variable "economic_pause" {
  description = "Economic hold: stop SQL and keep producers paused. Disable only after an explicit staged restart."
  type        = bool
  default     = true
}
