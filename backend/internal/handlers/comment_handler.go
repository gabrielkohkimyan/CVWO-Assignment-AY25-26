package handlers

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/gossip-with-go/internal/database"
	"github.com/yourusername/gossip-with-go/internal/models"
)

type CreateCommentRequest struct {
	Content         string `json:"content" binding:"required,min=1"`
	CreatedBy       uint   `json:"created_by" binding:"required"`
	ParentCommentID *uint  `json:"parent_comment_id,omitempty"`
}

func GetCommentsByPost(c *gin.Context) {
	postID := c.Param("postId")
	var comments []models.Comment

	// Get only top-level comments (where parent_comment_id is NULL)
	if err := database.DB.Where("post_id = ? AND parent_comment_id IS NULL", postID).
		Preload("Creator").
		Preload("Replies.Creator").
		Find(&comments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch comments"})
		return
	}

	c.JSON(http.StatusOK, comments)
}

func GetComment(c *gin.Context) {
	id := c.Param("commentId")
	var comment models.Comment

	if err := database.DB.Preload("Creator").Preload("Replies.Creator").First(&comment, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Comment not found"})
		return
	}

	c.JSON(http.StatusOK, comment)
}

func CreateComment(c *gin.Context) {
	postID := c.Param("postId")
	var req CreateCommentRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Convert postID to uint
	postIDUint, err := strconv.ParseUint(postID, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid post ID"})
		return
	}

	comment := models.Comment{
		PostID:          uint(postIDUint),
		Content:         req.Content,
		CreatedBy:       req.CreatedBy,
		ParentCommentID: req.ParentCommentID,
	}

	if err := database.DB.Create(&comment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create comment"})
		return
	}

	// Load the creator
	database.DB.Preload("Creator").First(&comment, comment.ID)

	c.JSON(http.StatusCreated, comment)
}

func UpdateComment(c *gin.Context) {
	id := c.Param("commentId")
	var comment models.Comment

	if err := database.DB.First(&comment, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Comment not found"})
		return
	}

	var req CreateCommentRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Check if user is the creator
	if comment.CreatedBy != req.CreatedBy {
		c.JSON(http.StatusForbidden, gin.H{"error": "Not authorized to update this comment"})
		return
	}

	comment.Content = req.Content

	if err := database.DB.Save(&comment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update comment"})
		return
	}

	database.DB.Preload("Creator").First(&comment, comment.ID)
	c.JSON(http.StatusOK, comment)
}

func DeleteComment(c *gin.Context) {
	id := c.Param("commentId")
	userID := c.Query("user_id")

	var comment models.Comment
	if err := database.DB.First(&comment, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Comment not found"})
		return
	}

	// Check if user is the creator
	userIDInt, _ := strconv.ParseUint(userID, 10, 32)
	if comment.CreatedBy != uint(userIDInt) {
		c.JSON(http.StatusForbidden, gin.H{"error": "Not authorized to delete this comment"})
		return
	}

	if err := database.DB.Delete(&comment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete comment"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Comment deleted successfully"})
}
