import type { Candidate, DataSet, Donation } from "#lib/types/donation-types.js";
import type { Trail } from "#lib/types/placemark-types.js";

export const subTitle = $state({ text: "" });
export const loggedInUser = $state({
  email: "",
  name: "",
  token: "",
  _id: ""
});
export const currentDonations = $state({ donations: [] as Donation[] });
export const currentCandidates = $state({ candidates: [] as Candidate[] });

export const currentDataSets = $state({
  donationsByMethod: {
    labels: ["paypal", "direct"],
    datasets: [{ values: [0, 0] }]
  } as DataSet,
  donationsByCandidate: {
    labels: [],
    datasets: [{ values: [] }]
  } as DataSet
});

export const currentTrails = $state({
  trails: [] as Trail[]
});
