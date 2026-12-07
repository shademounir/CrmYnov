variable "economic_pause" {
  description = "Economic hold: stop SQL and keep Sheets producer paused. No data or backup deletion."
  type        = bool
  default     = true
}
