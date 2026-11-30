import { currentDataSets, loggedInUser } from "#lib/runes.svelte.js";
import { donationService } from "#lib/services/donation-service.js";
import type { Candidate, Donation } from "#lib/types/donation-types.js";
import type LeafletMap from "#lib/ui/LeafletMap.svelte";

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

export async function refreshDonationMap(map: LeafletMap) {
  if (!loggedInUser.token) await donationService.restoreSession();
  const donations = await donationService.getDonations(loggedInUser.token);
  donations.forEach((donation: Donation) => {
    if (typeof donation.candidate !== "string") {
      const popup = `${donation.candidate.firstName} ${donation.candidate.lastName}: €${donation.amount}`;
      map.addMarker(donation.lat, donation.lng, popup);
    }
  });
  const lastDonation = donations[donations.length - 1];
  if (lastDonation) map.moveTo(lastDonation.lat, lastDonation.lng);
}
