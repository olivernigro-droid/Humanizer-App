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
