package models

import (
	"time"

	"gorm.io/gorm"
)

type Comment struct {
	ID              uint           `gorm:"primaryKey" json:"id"`
	PostID          uint           `gorm:"not null" json:"post_id"`
	ParentCommentID *uint          `json:"parent_comment_id,omitempty"`
	Content         string         `gorm:"type:text;not null" json:"content"`
	CreatedBy       uint           `gorm:"not null" json:"created_by"`
	Creator         User           `gorm:"foreignKey:CreatedBy" json:"creator"`
	Replies         []Comment      `gorm:"foreignKey:ParentCommentID" json:"replies,omitempty"`
	CreatedAt       time.Time      `json:"created_at"`
	UpdatedAt       time.Time      `json:"updated_at"`
	DeletedAt       gorm.DeletedAt `gorm:"index" json:"-"`
}
