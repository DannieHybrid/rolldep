#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("rolldep")
  .description("L2 Rollup Deployment Platform CLI")
  .version("0.1.0");

program.parse();
