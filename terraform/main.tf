resource "aws_security_group" "example" {
  name        = "example-sg"
  description = "Restricted SSH security group"

  ingress {
    description = "Restricted SSH access"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/8"]
  }

  egress {
    description = "Restricted outbound traffic"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["10.0.0.0/8"]
  }
}

resource "aws_network_interface" "example" {
  subnet_id       = "subnet-00000000"
  security_groups = [aws_security_group.example.id]
}
