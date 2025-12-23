package handlers

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/gossip-with-go/internal/database"
	"github.com/yourusername/gossip-with-go/internal/models"
)

type LoginRequest struct {
	Username string `json:"username" binding:"required,min=3,max=50"`
}

type LoginResponse struct {
	User  models.User `json:"user"`
	Token string      `json:"token"` // For now, just return user ID as simple token
}

func Login(c *gin.Context) {
	var req LoginRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Find or create user
	var user models.User
	result := database.DB.Where("username = ?", req.Username).First(&user)

	if result.Error != nil {
		// User doesn't exist, create new user
		user = models.User{Username: req.Username}
		if err := database.DB.Create(&user).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create user"})
			return
		}
	}

	c.JSON(http.StatusOK, LoginResponse{
		User:  user,
		Token: fmt.Sprintf("%d", user.ID), // Simple token for now
	})
}

func GetUser(c *gin.Context) {
	id := c.Param("userId")
	var user models.User

	if err := database.DB.First(&user, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	c.JSON(http.StatusOK, user)
}
