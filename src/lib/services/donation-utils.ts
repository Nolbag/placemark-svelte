import { currentDataSets } from "#lib/runes.svelte.js";
import type { Candidate, Donation } from "#lib/types/donation-types.js";

export function computeByMethod(donationList: Donation[]) {
  currentDataSets.donationsByMethod.datasets[0].values = [0, 0];
  donationList.forEach((donation) => {
    if (donation.method == "paypal") {
      currentDataSets.donationsByMethod.datasets[0].values[0] += donation.amount;
    } else if (donation.method == "direct") {
      currentDataSets.donationsByMethod.datasets[0].values[1] += donation.amount;
    }
  });
}

export function computeByCandidate(donationList: Donation[], candidates: Candidate[]) {
  currentDataSets.donationsByCandidate.labels = [];
  currentDataSets.donationsByCandidate.datasets[0].values = [];
  candidates.forEach((candidate) => {
    currentDataSets.donationsByCandidate.labels.push(
      `${candidate.lastName}, ${candidate.firstName}`
    );
    currentDataSets.donationsByCandidate.datasets[0].values.push(0);
  });

  candidates.forEach((candidate, i) => {
    donationList.forEach((donation) => {
      if (typeof donation.candidate !== "string" && donation.candidate._id == candidate._id) {
        currentDataSets.donationsByCandidate.datasets[0].values[i] += donation.amount;
      }
    });
  });
}
