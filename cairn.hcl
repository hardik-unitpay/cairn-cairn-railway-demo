project "cairn-railway-demo" {
  runtime = "bun"
}

service "api" {
  command = "bun run src/index.ts"
  expose  = true
}

postgres "main" {
  version = "16"
}
