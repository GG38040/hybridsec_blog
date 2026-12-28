---
title: "The Architecture of Unseen Worlds"
description: "Two experiments in the HybridSec Emergent Encoding Research Program test whether planetary orbital harmonics describe the past or predict the planets we have yet to discover."
pubDate: 2026-12-28
topic: "space"
tags: ["Emergence", "Exoplanets", "Astrophysics", "HybridSec Science Lab"]
featuredImage: "/images/blog/architecture-of-unseen-worlds/harmonic-orbital-replication.png"
featuredImageAlt: "Comparison of raw neighboring period ratios and gap-filled harmonic assignments"
author:
  name: "yankee0one"
  bio: "Former documentary junky turned pilot, turned sailor, turned cyborg"
  avatar: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg"
draft: false
---

*Can the mathematical structure of a planetary system reveal planets we have yet to discover?*

There is a peculiar quality to the way nature organizes itself. A sunflower's seeds form spirals. Crystals develop repeating geometries. A rotating fluid can organize into vortices. None of these structures requires a separate instruction for every component. The order arises from the rules, constraints and history of the system from which it emerges.

That observation motivates a question at the center of HybridSec's Emergent Encoding Research Program: when a new structure emerges, does it reshape its environment in a way that constrains the structures that emerge next?

A planetary system provides a particularly compelling laboratory. A collapsing cloud produces a star and a surrounding disk. The star, the disk and later the growing planets alter one another. The final architecture may preserve a record of some of those interactions.

But finding a mathematical pattern in that architecture is not the same as demonstrating that it can predict an unseen world.

In two exploratory experiments, HybridSec tested that distinction using a frozen catalog of 6,488 confirmed exoplanets, and a set of orbital predictions published nearly a decade ago.

## A forecast written in 2017

On September 25, 2017, Markus J. Aschwanden and Felix Scholkmann published [*Exoplanet Predictions Based on Harmonic Orbit Resonances*](https://doi.org/10.3390/galaxies5040056). Their approach modeled adjacent orbital periods using a limited set of small-integer ratios. A 3:2 relationship, for example, means that the inner planet completes three circuits in the time the outer planet completes two.

Such ratios are attractive because gravitational interactions can reinforce particular orbital configurations. However, a ratio close to 3:2 is not, by itself, evidence that two planets are dynamically locked in resonance. Establishing that generally requires information about the evolution of the relevant resonant angles.

Aschwanden and Scholkmann reported that 73 percent of their fitted harmonic ratios belonged to three categories: 3:2, 5:3 and 2:1. They also described 171 potential missing exoplanets. That second claim provides an unusually valuable opportunity: later observations can confront forecasts made before those observations were available.

## HS-EE-002: Reconstructing the harmonic architecture

Our first experiment extended the harmonic analysis to the December 28, 2026, snapshot of NASA's Exoplanet Archive. Among 6,488 confirmed planets, we identified 1,597 neighboring detected orbital pairs in 1,062 host systems. These are consecutive *detections*, not necessarily consecutive planets.

We separated two questions: how frequently do observed periods lie close to the proposed ratios, and how well can a harmonic model reconstruct the observed architecture after inserting hypothetical missing orbits?

<div class="my-6 [&_table]:w-full [&_tr]:border-b [&_tr]:border-gray-300 dark:[&_tr]:border-gray-700 [&_th]:py-2 [&_th:first-child]:text-left [&_td]:py-2 [&_td]:align-top [&_td:first-child]:pr-4 [&_td:last-child]:tabular-nums">

| Measurement | Result |
| --- | ---: |
| Observed pairs within 2% of any of seven ratios | 301 / 1,597 (18.85%) |
| Observed pairs within 2% of the three dominant ratios | 197 / 1,597 (12.34%) |
| Reconstructed systems | 349 |
| Hypothetical orbits inserted by the reconstruction | 550 |
| Reconstructed steps assigned to the three dominant ratios | 76.41% |
| Original study's fitted top-three share | 73% |

</div>

The reconstructed model broadly reproduces the earlier fitted pattern. On the reconstructed indices, the median system-level distance error was 1.68 percent for the harmonic model, compared with 3.42 percent for a geometric-spacing model. But those 550 hypothesized orbits are not planets we have discovered. They represent additional freedom in fitting an architecture we already know.

The raw data nevertheless show a localized feature near 3:2. Within the full sample, 87 pairs lie within the fixed central window around 3:2, versus 45 in the two adjoining sidebands of equal combined log width. The host-resampled excess is 2.63 per 100 observed pairs (95 percent interval: 1.13 to 4.22). The corresponding central excess near 2:1 is not established, and the Kepler transit-only subset provides weaker support. Both ratios display an asymmetry toward slightly wider separations in the full sample.

This is consistent with the possibility of dynamical processes sculpting planetary orbits. For example, [Lithwick and Wu (2012)](https://doi.org/10.1088/2041-8205/756/1/L11) showed how interactions and dissipation can drive initially near-resonant planets just wide of resonance. It does not require a resonant imprint left by a newborn star.

We then withheld whole systems from model training. On 183 held-out orbital pairs from 135 hosts, the harmonic density's mean log score was 0.10616, almost identical to the flexible kernel-density baseline's 0.10476. The difference, 0.00139, had a host-resampled 95 percent interval of −0.03571 to 0.04147. The data do not establish a reliable predictive advantage.

[![Held-out comparison of the harmonic and statistical orbital-ratio models](/images/blog/architecture-of-unseen-worlds/harmonic-heldout-density.png)](/images/blog/architecture-of-unseen-worlds/harmonic-heldout-density.png)

The lesson is important: a model can compress a known architecture into elegant ratios without possessing equivalent power to predict an unknown one.

## HS-EE-003: The decade-later prediction test

The second experiment returned to Table 2 of the 2017 paper rather than fitting new forecasts to our modern catalog.

Two source issues required care. The article describes 171 predictions, but its published table contains 175 parenthesized orbital positions across 62 named systems. We retained all 175 rather than choosing four to omit. The table also labels its distance coordinate in astronomical units, yet its printed values do not agree with known absolute semimajor axes. We treated the values as a relative distance coordinate and used Kepler's period–distance relation to calibrate each eligible system against historical, unparenthesized orbits. We cannot establish the reason for the printed unit discrepancy.

This yielded 156 usable forecast positions in 67 gaps across 58 linked systems. Calibration used confirmed planets dated no later than 2016 and Kepler's DR25 candidate periods, not later discovery periods. The [DR25 delivery log](https://exoplanetarchive.ipac.caltech.edu/docs/q1_q17dr25_koi_log.pdf) documents closure of that table in August 2017, before publication. To avoid ambiguity in the NASA catalog's year-only discovery field, the primary outcome window begins in 2018.

The primary sample contained nine later confirmations among the 61 linked forecast hosts. Five were already known Kepler candidates; one additional orbit lay near an unparenthesized historical slot; and three were other later detections, all outside eligible forecast gaps. Four later confirmations fell within the eligible gaps, but all four were associated with prepublication candidates.

This leaves **zero independent new confirmed orbits inside the eligible gaps for the primary statistical test**. It is an inconclusive result, not evidence that all 156 calibrated positions are empty.

As a sensitivity check, we allowed later confirmations of known candidates. At a multiplicative 10 percent period tolerance, one of four in-gap confirmations matched a printed harmonic prediction. An equally spaced logarithmic baseline with the same number of slots and identical bounds also matched one. Ten thousand random, log-uniform slot placements yielded a mean of 0.462 matches, with at least one match in approximately 40 percent of simulations. Those outcomes are contaminated by historical candidate information and cannot establish independent prediction skill.

### Two revealing systems

One apparent success illustrates the hazard. Kepler-1802 b has a current catalog period of 15.45 days, near the 16.55-day harmonic forecast. Yet NASA's [system records](https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-1802) identify the same object as KOI-2174.03, already listed at approximately 7.73 days in the older catalog. Its revised period, nearly double the original, made the later confirmation look like a new predicted planet. Once we matched candidate identity rather than period alone, the apparent independent hit disappeared. The geometric baseline predicts 16.56 days, essentially the same result.

A genuinely new discovery arrived even earlier. On December 14, 2017, [NASA announced Kepler-90i](https://www.nasa.gov/news-release/artificial-intelligence-nasa-data-used-to-discover-eighth-planet-circling-distant-star/), with a period of approximately 14.45 days. We examined it separately because its exact announcement date is known, although the primary window excludes 2017. The relevant printed prediction calibrates to 22.50 days, almost identical to the geometric baseline's 22.49 days. Both miss at tolerances of 5, 10 and 20 percent.

[![Two historical prediction cases: a missed independent discovery and a revised period of an existing candidate](/images/blog/architecture-of-unseen-worlds/decade-later-prediction-test.png)](/images/blog/architecture-of-unseen-worlds/decade-later-prediction-test.png)

This is not a comprehensive verdict on the historical forecasts. A planet may exist without transiting its star, or its transit signal may be too faint to identify. Some target stars received much more observation than others. The present experiment conditions on cataloged discoveries and does not yet incorporate target-by-target coverage, planet radius distributions or detection efficiencies. NASA makes [Kepler injection and recovery products](https://exoplanetarchive.ipac.caltech.edu/docs/Kepler_Data_Products_Overview.html) available for that more demanding next stage.

## Where might the encoding occur?

The larger hypothesis remains fascinating. If the arrival of one structure changes the likelihood of another, then the distribution of planets could contain measurable information about the events that preceded them.

A young star and its disk are not a blank slate. Accretion, gas pressure, magnetic fields, temperature transitions and gravitational interactions organize material. Advanced observations already reveal dust rings, gaps, vortices and spirals. [The Max Planck Institute for Astronomy](https://www.mpia.de/en/independent-research-groups/exoworlds-imaging/research/protoplanets) describes several possible origins of these features, including embedded planets, magnetic processes and condensation or sublimation boundaries. Some structures may be sites conducive to future formation; others may be consequences of planets already present.

A separate question raised by LIGO is whether the changing gravitational field of a forming star might influence the disk. It is essential to distinguish propagating gravitational radiation from ordinary gravity-driven density and pressure waves. [LIGO's scientific collaboration](https://ligo.org/science-summaries/O1NarrowBandCW/) explains why asymmetric, time-varying mass distributions can radiate gravitational waves whereas a perfectly symmetric spinning body does not. Increasing stellar mass changes the gravitational potential, but does not by itself produce persistent concentric gravitational wells. Nor does an observation of waves from a compact binary establish such a mechanism in a forming planetary disk.

The useful scientific question is therefore not whether we can find integers in planetary data. It is whether a star and disk's initial conditions create reproducible, measurable probability distributions for future planetary architecture that are not already explained by established formation and migration processes.

In principle, such a model might estimate a distribution of orbital periods, planet masses and multiplicities using a star's mass, rotation, formation epoch and disk properties. It would not predict an exact system from three stellar parameters unless the evidence established that those parameters were sufficient.

## The next observation

The next HybridSec experiment should ask whether the stellar and disk variables improve predictions on entirely unseen systems after traditional disk physics, observational selection and known planetary interactions are accounted for. A parallel early-disk experiment should compare ring positions with dynamical scales defined in advance, separating disks with evidence of embedded planets from younger systems where the origin of the structure is less certain.

The most valuable outcome will not be a visually compelling pattern. It will be an increase in predictive information: a model that assigns higher calibrated probability to future observations than its competitors, and does so before the observations are made.

That is the difference between discovering the appearance of order and discovering something about how nature generates it.

---

*Research note: HS-EE-002 is an independent new-sample methodological replication, not an exact reconstruction of the original authors' unprovided code or archival sample. HS-EE-003 is an exploratory historical forecast audit. The primary test uses a deliberately conservative year cutoff and identity-based historical candidate exclusion; the verified December 2017 discovery is a supplemental case. Neither experiment establishes a natal stellar imprint. All counts, fitted positions, scoring rules, frozen inputs and reproducible code are preserved in the accompanying research package. The article is a research-program report, not a peer-reviewed finding.*

### References and data

- Aschwanden, M. J., & Scholkmann, F. (2017). [Exoplanet Predictions Based on Harmonic Orbit Resonances](https://doi.org/10.3390/galaxies5040056). *Galaxies*, 5(4), 56. Table 2 used under the article's open-access license.
- NASA Exoplanet Archive. [Planetary Systems Composite Parameters](https://exoplanetarchive.ipac.caltech.edu/docs/API_PSCompPars_columns.html). Frozen 6,488-planet catalog, retrieved December 28, 2026.
- NASA Exoplanet Archive. [Kepler DR25 KOI delivery log](https://exoplanetarchive.ipac.caltech.edu/docs/q1_q17dr25_koi_log.pdf); [Kepler-1802 system record](https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-1802); [Kepler data products](https://exoplanetarchive.ipac.caltech.edu/docs/Kepler_Data_Products_Overview.html).
- NASA (2017). [Artificial Intelligence, NASA Data Used to Discover Eighth Planet Circling Distant Star](https://www.nasa.gov/news-release/artificial-intelligence-nasa-data-used-to-discover-eighth-planet-circling-distant-star/).
- Lithwick, Y., & Wu, Y. (2012). [Resonant Repulsion of Kepler Planet Pairs](https://doi.org/10.1088/2041-8205/756/1/L11). *The Astrophysical Journal Letters*, 756, L11.
- Max Planck Institute for Astronomy. [Protoplanets](https://www.mpia.de/en/independent-research-groups/exoworlds-imaging/research/protoplanets).
- LIGO Scientific Collaboration. [Hunting for gravitational waves from known pulsars within a narrow range of candidate frequencies](https://ligo.org/science-summaries/O1NarrowBandCW/).
