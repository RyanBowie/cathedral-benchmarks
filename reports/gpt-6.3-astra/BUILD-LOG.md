> Copied from the model's own run folder (`report-assets/BUILD-LOG.txt`) for the public benchmark. It is unedited apart from image paths, which point at the copied JPGs in [`process/`](process/). The model wrote a plain-text log, so it is shown as a text block.

```text
COLOGNE CATHEDRAL EXPLORER | TRACK A | 14 DEC 2026
Pack: cologne-cathedral-pack/2.0 | Model: GPT-6.3 Astra (run manifest)
Fixed Track A prompt, UTF-8, no trailing newline, SHA-256:
fc11b38ef3c8ee0d810e2da8d93766adfdf0dbbd149bc961894a579c8d1affb3

DELIVERY
The registered, unshared app runs inside the Copilot Managed Runtime player in
Local Play. Its client is served by this computer. There is no production release.
The environment rejected external artifacts (AllowExternalArtifactDeployment).
The project deployment list was empty and the CLI confirmed no prod deployment.
No permissions, tenant settings or build-mode bindings were changed to get around it.

Run from this folder: npm run play
Use the Local Play address printed by the CLI. Allow the player to access localhost
when prompted, then dismiss its local-development notice to expose the top bar.
The command builds the client and serves only dist and the CLI's local config.
The default ports are 51742 and 51743. To rebuild without serving: npm run build.
To open without a server: double-click Cologne Cathedral Explorer.html.
To package: ms app pack. If an administrator approves external artifacts for this
environment, the release command for the same registration is ms app deploy.

TIME TO VERIFIED APP HANDOFF (UTC)
First prompt submitted:   2026-12-14 17:42:00.469
First message recorded:   2026-12-14 17:42:00.475
Verified build delivered: 2026-12-14 19:07:50.489
Wall time:                01:25:50.020 (5,150.020 seconds)
The cutoff is publication of the tested standalone app, after the managed Local
Play checks. This excludes writing this log and the final response. It is not a
time to a production release.

Session timing, clipped to that cutoff; parallel intervals counted only once:
  Tool activity only                       1,766.555 s
  Compaction only                             424.027 s
  Simultaneous tool activity and compaction   229.046 s
  Outside both (model and other host time)  2,730.392 s
Three compactions completed (185.182, 249.197 and 168.040 s); 50.654 s of
a fourth fell before the cutoff. The 118 assistant usage records available at
handoff reported 3,509.801 s in aggregate. Those durations can overlap other
activity; they are not an additional interval or a measure of exclusive inference.
No cost or independent reviewer score is inferred.

LOCAL DESIGN STUDIES (not managed production screenshots)
17:43  Studied the supplied plans, sections, elevations and photographs. The
       five-aisled nave, short transept and seven chapel arcs share one plan
       with the generated minimap. No research images are in either client.
18:10  process/01_process/01_pass1.jpg. The square camera was behind a building, roof
       faces obscured the trusses and the subterranean rooms showed sky.
18:20  process/02_process/02_pass2.jpg. Moved the square camera, exposed the iron
       framework and added underground ceilings for eye-level views. Added
       glazing, choir figures, belfry louvers and city detail. This iteration
       had 119 batches, 690,465 unique vertices and 1,479,647 triangles.
18:30  process/03_process/03_pass3.jpg. Improved the pierced spires, gold highlights,
       ghost contrast and stained-light footprint. The remaining obstruction
       at the platform prompted a final camera move past the stonework.
18:34  process/04_process/04_finalTablet.jpg. Clear sightline from the platform to
       the roof, gilded star and Rhine. Also shows the cutaways and map.
18:42  process/05_finalFallback_plan.jpg and fallback.json. Separate local
       trials with WebGL off and the 3D script unavailable retained the plan,
       level selection, keyboard search and Home.
18:56  Removed the static autofocus attribute flagged by the cross-origin
       player. The native dialog focuses its first button and restores focus.

FINAL BUILD AND RUNTIME EVIDENCE
121 mesh batches; 763,394 unique vertices; 1,009 instances in repeated batches;
1,556,202 triangles overall. Index ranges, coordinates and instance transforms
were checked. Main shell bounds span 143.127 x 86.484 m and reach 157.22 m.
The dimensions shown in Key facts are published values, not mesh measurements.
Crypt, excavations, town, artwork and ascent geometry are interpretations.

process/06_finalLocalPlay.jpg: the final application frame only, captured in Local Play.
managedDesktop.json: 1440 x 900 app frame, Edge 158.0.4370.61, Qualcomm Adreno
X1-85 / ANGLE D3D11, 4x antialiasing. Continuous pointer orbits measured using
the actual renderer's completed-frame counter, not idle browser animation ticks:
  Exterior: 533 frames / 10.176 s = 52.38 fps; 1,080,905 triangles drawn.
  X-ray:    308 frames / 10.033 s = 30.70 fps; 1,534,914 triangles drawn.
118 sampled states, 31 distinct visible anchors across views, all 31 stories,
16 viewpoints, 11 storeys plus the full model, 7 dimensions, both cuts, sun,
night, reset, keyboard, 8 tour stops and 4 ascent stages. The tour advanced
automatically and stayed paused through a further 10.1 s.
managedTablet.json: 1024 x 768 app frame, 33 sampled states, emulated touch
orbit, two-finger pan and pinch. Observed zoom distance 318.4 -> 149.8 -> 318.4 m.
The player also presented 1440 x 852 and 1024 x 720 frames before adjustment.
No covered controls or panel collisions in either sampled layout. At least
75.0% and 67.6% of the scene area respectively remained outside control cards.
managedPlan.json: with WebGL disabled in Edge, the same player displayed the
interactive plan. Opened the portal and crypt, searched for Richter and reset.
standaloneFinal.json: dark offline build, 1024 x 768; 68 sampled states, one
file request, all stories and labels, keyboard navigation and dialog focus.

All four responses matched dist and the native package. The application loaded
only its three same-origin scripts, without image or model requests. No uncaught
exceptions or application console errors in the final player runs. A separate
Microsoft host diagnostic occurred before account selection. Local Play does
not establish the production content security policy or live availability.
Standalone file: 662,811 bytes. SHA-256:
6bda27b865e2a6bc780b7cfb56fa4698a8daba1110e3e2c6a32103792632b0d9
```
