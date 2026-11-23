<script lang="ts">
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import { donationService } from "#lib/services/donation-service.js";
  import Card from "#lib/ui/Card.svelte";
  import { onMount } from "svelte";
  import DonateForm from "./DonateForm.svelte";
  import type { Candidate } from "#lib/types/donation-types.js";

  subTitle.text = "Make a Donation";
  let candidateList = $state<Candidate[]>([]);

  onMount(async () => {
    candidateList = await donationService.getCandidates(loggedInUser.token);
  });
</script>

<Card title="Please Donate">
  <DonateForm {candidateList} />
</Card>
