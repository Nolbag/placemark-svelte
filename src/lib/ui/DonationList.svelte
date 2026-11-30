<script lang="ts">
  import { currentDonations } from "#lib/runes.svelte.js";
  import type { Donation } from "#lib/types/donation-types.js";

  function candidateName(donation: Donation) {
    if (typeof donation.candidate === "string") {
      return donation.candidate;
    }
    return `${donation.candidate.lastName}, ${donation.candidate.firstName}`;
  }
</script>

<table class="table is-fullwidth">
  <thead>
    <tr>
      <th>Amount</th>
      <th>Method</th>
      <th>Candidate</th>
      <th>Donor</th>
    </tr>
  </thead>
  <tbody>
    {#each currentDonations.donations as donation (donation._id)}
      <tr>
        <td>
          {donation.amount}
        </td>
        <td>
          {donation.method}
        </td>
        <td>
          {candidateName(donation)}
        </td>
        <td>
          {donation.donor}
        </td>
      </tr>
    {/each}
  </tbody>
</table>
