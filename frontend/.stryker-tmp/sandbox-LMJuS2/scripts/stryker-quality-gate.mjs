// @ts-nocheck
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculateMutationTestMetrics } from 'mutation-testing-metrics';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reportPath = path.resolve(__dirname, '../reports/mutation/mutation.json');

const formatSuggestions = (results) =>
  results
    .slice(0, 3)
    .map((result) => `${result.name} (survived: ${result.metrics.survived}, no coverage: ${result.metrics.noCoverage})`)
    .join('; ');

try {
  const rawReport = await readFile(reportPath, 'utf8');
  const report = JSON.parse(rawReport);
  const metricsResult = calculateMutationTestMetrics(report).systemUnderTestMetrics;
  const score = metricsResult.metrics.mutationScore;
  const formattedScore = score.toFixed(2);
  const weakAreas = metricsResult.childResults
    .filter((result) => result.metrics.survived > 0 || result.metrics.noCoverage > 0)
    .sort((left, right) => {
      const leftWeight = left.metrics.survived + left.metrics.noCoverage;
      const rightWeight = right.metrics.survived + right.metrics.noCoverage;
      return rightWeight - leftWeight;
    });

  if (score < 70) {
    console.error(`Mutation score ${formattedScore} is below the required threshold of 70.`);
    if (weakAreas.length > 0) {
      console.error(`Priority targets: ${formatSuggestions(weakAreas)}`);
    }
    process.exit(0);
  }

  if (score < 80) {
    const suggestions = weakAreas.length > 0
      ? `Focus next on ${formatSuggestions(weakAreas)}.`
      : 'Review survived mutants in the HTML report and add targeted assertions for branches and edge cases.';

    console.log(`::warning title=Mutation score below target::Mutation score ${formattedScore} is between 70 and 79. ${suggestions}`);
    process.exit(0);
  }

  console.log(`Mutation score ${formattedScore} meets the high threshold.`);
} catch (error) {
  console.log('::warning title=Mutation summary unavailable::Could not read the Stryker JSON report to print the quality summary.');
}