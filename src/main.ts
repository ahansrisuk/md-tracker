import { Command } from "commander";

const program = new Command();

program
  .name("md-tracker")
  .description(
    "CLI for tracking habits, behaviors, and other metrics in Markdown"
  )
  .version("1.0.0");

program
  .command("show")
  .description("Displays a specified tracked metric")
  .argument("<name>", "Name of the tracked metric")
  .option("-m, --month", "list totals for the month")
  .action((name, options) => {
    console.log(`listing ${name}`);
  });

program.parse();
