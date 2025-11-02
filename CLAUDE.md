# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains a proxy auto-config (PAC) file that implements a split-tunneling proxy configuration. The PAC file routes specific international services through a proxy while allowing direct connections for local networks and other destinations.

## Architecture

The project consists of a single `proxy.pac` file containing JavaScript functions that define proxy routing rules:

- **Core Functions:**
  - `isInAbroad(host)`: Identifies international services that should use proxy
  - `isInChina(host)`: Identifies Chinese domains (currently unused in main logic)
  - `isLocalNetwork(host)`: Identifies local network ranges for direct connection
  - `FindProxyForURL(url, host)`: Main PAC function that determines proxy routing

- **Proxy Logic:**
  1. Local networks → Direct connection
  2. Specific international services → Proxy (192.168.1.2:7897) with fallback to direct
  3. All other destinations → Direct connection

## Configuration

- **Proxy Server:** 192.168.1.2:7897
- **Mode:** Blacklist approach (only specific services use proxy)
- **Fallback:** Direct connection if proxy fails

## Service Categories

**International Services (proxied):**
- chatgpt.com, youtube.com, github.com
- google.com, huggingface.com, openai.com
- nextcloud.com, notebooklm.google.com

**Local Networks (direct):**
- Plain hostnames, .local domains
- Private IP ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 127.0.0.0/8)

**Chinese Domains (defined but unused):**
- .cn TLD and major Chinese services

## Usage

This PAC file is designed to be used with systems that support proxy auto-configuration. No build process or package management is required - the file can be used directly by configuring it in system proxy settings or browser proxy configuration.