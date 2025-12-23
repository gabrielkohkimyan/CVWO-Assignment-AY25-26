package handlers

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/gossip-with-go/internal/database"
	"github.com/yourusername/gossip-with-go/internal/models"
)

type CreateTopicRequest struct {
	Title       string `json:"title" binding:"required,min=1,max=200"`
	Description string `json:"description"`
	CreatedBy   uint   `json:"created_by" binding:"required"`
}

func GetAllTopics(c *gin.Context) {
	var topics []models.Topic

	if err := database.DB.Preload("Creator").Find(&topics).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch topics"})
		return
	}

	c.JSON(http.StatusOK, topics)
}

func GetTopic(c *gin.Context) {
	id := c.Param("topicId")
	var topic models.Topic

	if err := database.DB.Preload("Creator").Preload("Posts").First(&topic, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Topic not found"})
		return
	}

	c.JSON(http.StatusOK, topic)
}

func CreateTopic(c *gin.Context) {
	var req CreateTopicRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	topic := models.Topic{
		Title:       req.Title,
		Description: req.Description,
		CreatedBy:   req.CreatedBy,
	}

	if err := database.DB.Create(&topic).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create topic"})
		return
	}

	// Load the creator
	database.DB.Preload("Creator").First(&topic, topic.ID)

	c.JSON(http.StatusCreated, topic)
}

func UpdateTopic(c *gin.Context) {
	id := c.Param("topicId")
	var topic models.Topic

	if err := database.DB.First(&topic, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Topic not found"})
		return
	}

	var req CreateTopicRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Check if user is the creator
	if topic.CreatedBy != req.CreatedBy {
		c.JSON(http.StatusForbidden, gin.H{"error": "Not authorized to update this topic"})
		return
	}

	topic.Title = req.Title
	topic.Description = req.Description

	if err := database.DB.Save(&topic).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update topic"})
		return
	}

	database.DB.Preload("Creator").First(&topic, topic.ID)
	c.JSON(http.StatusOK, topic)
}

func DeleteTopic(c *gin.Context) {
	id := c.Param("topicId")
	userID := c.Query("user_id")

	var topic models.Topic
	if err := database.DB.First(&topic, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Topic not found"})
		return
	}

	// Check if user is the creator
	userIDInt, _ := strconv.ParseUint(userID, 10, 32)
	if topic.CreatedBy != uint(userIDInt) {
		c.JSON(http.StatusForbidden, gin.H{"error": "Not authorized to delete this topic"})
		return
	}

	if err := database.DB.Delete(&topic).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete topic"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Topic deleted successfully"})
}
