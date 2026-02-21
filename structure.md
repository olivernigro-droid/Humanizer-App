# Project Structure Setup

To replicate this project structure in another workspace or instance, copy and run the following shell script in your terminal.

## Setup Script

```bash
#!/bin/bash

# Define the project root (current directory or change as needed)
PROJECT_ROOT="."

echo "Setting up project structure in $PROJECT_ROOT..."

# Create directories
mkdir -p "$PROJECT_ROOT/.tmp"
mkdir -p "$PROJECT_ROOT/executions"
mkdir -p "$PROJECT_ROOT/directives"

# Create files
touch "$PROJECT_ROOT/.env"
touch "$PROJECT_ROOT/Claude.md"

# Create README.md
cat <<EOF > "$PROJECT_ROOT/README.md"
# Project Name

This repository follows an agent-driven development structure.

## Structure

- **executions**: Contains Python scripts that perform various tasks.
- **directives**: Contains markdown files that explain how to use the files and tools.
- **.tmp**: A directory for temporary builds and intermediate files.
- **Claude.md**: A file for agent-specific context and memory.
- **.env**: Environment variables for credentials.

## Usage

Refer to the `directives` folder for detailed instructions on how to use the scripts and tools in this project.
EOF

# Create Agent Guide Directive
cat <<EOF > "$PROJECT_ROOT/directives/agent_guide.md"
# Agent Guide

This directive explains the folder structure and usage of the project.

## Folder Structure

- **executions**: Place Python scripts here that perform actual tasks.
- **directives**: Place markdown files here that explain how to use the scripts or tools.
- **.tmp**: Use this folder for any temporary files or builds.
- **Claude.md**: Use this file to store context or memory for the agent.

## Workflow

1.  **Directives**: Read the directives to understand the available tools and processes.
2.  **Executions**: Run the scripts in the `executions` folder to perform tasks.
3.  **Context**: Update `Claude.md` with any relevant information that should be persisted across sessions.
EOF

# Create Test Execution Script
cat <<EOF > "$PROJECT_ROOT/executions/test_task.py"
def main():
    print("Execution environment is set up correctly.")

if __name__ == "__main__":
    main()
EOF

echo "Project structure setup complete!"
```

## Instructions

1. Copy the script above.
2. Paste it into a file (e.g., `setup.sh`) or run it directly in your terminal.
3. Make sure to run it in the root directory where you want the project to be initialized.

   Skills and slash commands should be places in a .claude folder -
