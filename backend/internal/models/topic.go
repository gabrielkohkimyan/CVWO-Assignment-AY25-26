package models

import (
	"time"

	"gorm.io/gorm"
)

type Topic struct {
	ID          uint           `gorm:"primaryKey" json:"id"`
	Title       string         `gorm:"not null" json:"title"`
	Description string         `json:"description"`
	CreatedBy   uint           `gorm:"not null" json:"created_by"`
	Creator     User           `gorm:"foreignKey:CreatedBy" json:"creator"`
	Posts       []Post         `gorm:"foreignKey:TopicID" json:"posts,omitempty"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
}
