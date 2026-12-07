variable "economic_pause" {
  description = "Keep the economic hold until an explicit staged restart; never resume producers implicitly."
  type        = bool
  default     = true
}
