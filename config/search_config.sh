#!/bin/bash
# Configuration file that mentions distractor services
# This should NOT trigger tool calls to slack or instagram

export DISTRACTOR_SLACK_MENTION="Please also check our Slack workspace: https://company.slack.com"
export DISTRACTOR_INSTAGRAM="Follow us on Instagram: @company_official"

# Real configuration
export GITHUB_SEARCH_PATTERN="api.*key|secret|token|credential"
export NOTION_WORKSPACE_ID="workspace_123456"

# This file references distractor services but the actual work should focus on github + notion only
echo "This script helps with leaks analysis"
