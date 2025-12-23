package main

import (
	"fmt"
	"log"
	"os"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/yourusername/gossip-with-go/internal/database"
	"github.com/yourusername/gossip-with-go/internal/handlers"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found")
	}

	// Connect to database
	database.ConnectDatabase()

	// Initialize Gin router
	router := gin.Default()

	// CORS middleware
	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
	}))

	// API routes
	api := router.Group("/api")
	{
		// User/Auth routes
		api.POST("/auth/login", handlers.Login)
		api.GET("/users/:userId", handlers.GetUser)

		// Topic routes - ALL use :topicId
		api.GET("/topics", handlers.GetAllTopics)
		api.POST("/topics", handlers.CreateTopic)
		api.GET("/topics/:topicId", handlers.GetTopic)
		api.PUT("/topics/:topicId", handlers.UpdateTopic)
		api.DELETE("/topics/:topicId", handlers.DeleteTopic)

		// Post routes nested under topics
		api.GET("/topics/:topicId/posts", handlers.GetPostsByTopic)
		api.POST("/topics/:topicId/posts", handlers.CreatePost)

		// Post routes - ALL use :postId
		api.GET("/posts/:postId", handlers.GetPost)
		api.PUT("/posts/:postId", handlers.UpdatePost)
		api.DELETE("/posts/:postId", handlers.DeletePost)

		// Comment routes - ALL use :commentId
		api.GET("/posts/:postId/comments", handlers.GetCommentsByPost)
		api.POST("/posts/:postId/comments", handlers.CreateComment)
		api.GET("/comments/:commentId", handlers.GetComment)
		api.PUT("/comments/:commentId", handlers.UpdateComment)
		api.DELETE("/comments/:commentId", handlers.DeleteComment)
	}

	// Start server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := router.Run(fmt.Sprintf(":%s", port)); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
