# TouriQR Hackathon B2B AI Route Platform Design

## Goal

Turn the existing TouriQR consumer-facing 3D cultural experience into a working hotel and hostel distribution platform during TourisTech Hackathon 2026. A hotel employee creates a branded campaign, receives a QR code, and gives that QR to guests. A guest scans it without creating an account, states their interests and available time, receives a validated AI-assisted Kaleiçi route, and opens the existing 3D landmark stories.

The final jury demonstration must prove one complete cross-device flow:

1. A hotel creates a campaign in the business panel.
2. The panel stores the campaign in Supabase and generates a short public link plus QR code.
3. A separate phone scans the QR without authentication.
4. The guest chooses interests, time, and walking preference or writes a short request.
5. The route service returns a valid personalized Kaleiçi itinerary.
6. The guest opens the first stop and uses its 3D story experience.
7. The hotel panel displays a real anonymous scan count.

## Hackathon strategy

### Prepared before the hackathon

- The six mobile-ready GLB assets, their stable node contracts, and reference provenance packs.
- A responsive consumer landing page and reusable landmark experience shell.
- Curated Story Bible content for every landmark.
- Landmark metadata: themes, estimated visit duration, coordinates, and walking connections.
- The established graphite, warm-stone, cyan, and gold visual system.
- A documented and recorded pre-hackathon baseline: Git commit/tag, short screen recording, screenshots, current feature list, and missing-feature list.
- A presentation skeleton describing the problem, target customer, and starting state.

Preparing these assets is allowed by the competition rules but must be disclosed explicitly. The baseline must be frozen before development starts at 12:00 on 25 July 2026.

### Built during the hackathon

- Supabase project integration, schema, authentication, RLS policies, and seed data.
- Hotel/hostel business panel.
- Campaign creation and landmark-pool selection.
- Public campaign link and real QR generation.
- Account-free guest preference flow.
- AI-assisted route generation with deterministic validation and fallback.
- Anonymous campaign scan and experience-start events.
- Deployment, cross-device verification, final before/after evidence, and pitch.

This boundary gives the jury a clear product transformation: the team starts with a polished cultural prototype and finishes with a distributable B2B tourism platform.

## Users and roles

### Partner operator

The first customer is a hotel or hostel. The architecture uses the general term `partner` so agencies, guides, municipalities, museums, and destination organizations can be added later without renaming the domain model.

A partner operator authenticates through Supabase Auth and can view or edit only their own partner and campaigns.

### Guest

The guest never creates an account and is never asked for a name, email address, phone number, social login, or location permission. A guest may open an active public campaign, submit route preferences, use the generated itinerary, and emit anonymous product events.

The guest's current itinerary and progress are stored in `sessionStorage` for refresh recovery. No personal profile is created.

## Product surfaces

### Consumer landing and landmark experience

The existing responsive landing and R3F landmark viewer remain the public product foundation. Each landmark uses a typed story definition, named GLB hotspot and focus nodes, camera choreography, progress, and mobile story sheets.

### Business panel

The hackathon panel provides one narrow vertical slice:

- Demo partner identity and basic branding.
- Campaign list with active state and scan count.
- Create-campaign form.
- Campaign name and welcome text.
- Select the eligible Kaleiçi landmarks.
- Generate and display the public URL and QR code.
- Open the public campaign in a new device for testing.

The panel will not include billing, reservations, advanced analytics, staff-role administration, file-based logo upload, or a general-purpose CMS.

### Public campaign

The public route uses `/c/[campaignSlug]`. It shows a compact partner-branded welcome, followed by:

- Interest chips: history, architecture, view/photo, and relaxed discovery.
- Duration: 30, 60, or 90 minutes.
- Walking preference: relaxed, balanced, or active.
- Optional free-text intent such as “I have one hour, want architecture and photos, and do not want to walk much.”
- One primary action: `Rotamı oluştur`.

No authentication gate may appear in this flow.

## AI route design

AI is a core final-demo capability, not a decorative chatbot.

The hackathon implementation uses OpenAI behind the `AiRouteService` boundary. The guest calls a server-only `POST /api/routes/generate` endpoint; the browser never calls the model provider directly. The provider remains replaceable because the rest of the application consumes only the typed route contract.

The route request includes only structured campaign and landmark data plus the guest's anonymous choices. The model may:

- Interpret optional natural-language intent.
- Rank eligible landmarks by thematic fit.
- Produce a short route title, theme, and explanation.
- Suggest a subset of allowed landmark IDs.

The model may not invent landmarks or historical facts. Curated Story Bible content remains the source of truth.

The model response must use a strict structured contract containing:

- `title`
- `theme`
- `landmarkIds`
- `estimatedMinutes`
- `reason`

After generation, a deterministic route engine validates every landmark ID, campaign eligibility, time budget, walking preference, and route connection. It orders the accepted stops spatially and recalculates the final duration. Invalid output is rejected rather than partially trusted.

If the AI request times out, fails, or returns invalid data, the deterministic engine produces a valid route from the same preferences. The guest sees a route instead of an error. The final demo therefore remains usable without the model provider.

The AI API key stays server-side. No provider secret is exposed through a public environment variable or browser bundle.

## Supabase architecture

### Tables

- `partners`: general partner identity, type, slug, display name, brand colors, and active state.
- `partner_members`: maps authenticated users to partners and future member roles.
- `landmarks`: published landmark metadata, tags, estimated visit minutes, coordinates, GLB path, and experience slug.
- `landmark_connections`: directional or symmetric walking minutes between landmark pairs.
- `campaigns`: partner-owned campaign name, slug, welcome copy, active state, and timestamps.
- `campaign_landmarks`: eligible landmarks for a campaign.
- `scan_events`: anonymous campaign scan timestamp and campaign ID.
- `experience_events`: anonymous route-start, landmark-open, and route-complete events with campaign ID.

No table stores guest identity, free-text history, or precise location. Optional route free text is processed transiently and is not persisted.

### Access rules

- RLS is enabled on every exposed table.
- Authenticated partner members can read and modify only their partner's campaigns and campaign-landmark rows.
- Guests can read only active campaigns, their public partner branding, published landmarks, and the campaign's eligible landmark rows.
- Anonymous guests may insert a restricted event shape but cannot select event rows.
- Partner members may read aggregate event counts for their own campaigns.
- `service_role` is never included in client code.
- Authorization uses ownership predicates, not only `TO authenticated`.
- Campaign slugs are public identifiers, not authorization secrets.

### Extensibility

The initial UI says “Otel Paneli,” while the domain remains partner-neutral. A future `partner.type` may represent hotels, hostels, agencies, guides, municipalities, museums, or destination organizations. New cities and experiences are data additions rather than new application architectures.

## Application boundaries

- `LandmarkRegistry`: typed landmark, story, tag, duration, coordinate, and GLB contract data.
- `RouteEngine`: deterministic eligibility, time-budget, connection, and fallback logic.
- `AiRouteService`: server-only OpenAI request, strict structured response validation, and provider isolation.
- `CampaignRepository`: Supabase campaign and partner data access.
- `EventRepository`: restricted anonymous event writes and partner aggregate reads.
- `PartnerPanel`: authenticated campaign-management UI.
- `GuestCampaign`: public, account-free preference and route UI.
- `LandmarkExperience`: reusable R3F viewer for the selected stop.

Each boundary exposes typed inputs and outputs so the AI provider, database repository, and 3D implementation can change independently.

## Two-person team model

### Technical owner

The technical owner handles schema and RLS, Next.js routes, Supabase integration, QR generation, route logic, AI integration, R3F landmark connections, deployment, and technical debugging.

### Product and pitch operator

The second member is comfortable presenting but needs explicit execution instructions. Their work is organized as short checklists with a verifiable output:

- Record mentor feedback and convert it into ranked notes.
- Enter approved campaign and landmark copy from prepared sheets.
- Test every acceptance scenario on phone and desktop.
- Generate and scan the demo QR on a separate device.
- Record screenshots and the backup demo video.
- Maintain the before/after feature table and progress board.
- Build slides from the prepared outline.
- Rehearse and deliver the final pitch.

The second member does not own code architecture, database policies, or unscripted technical decisions.

## Failure handling

- Invalid or inactive campaign: show a branded unavailable-state page.
- Supabase read failure: offer retry and keep a static demo campaign available for the final presentation.
- AI failure or timeout: run deterministic route fallback automatically.
- Invalid AI landmark IDs: discard the response and use fallback.
- GLB contract failure: disable only the affected story or landmark, preserving the rest of the route.
- QR camera failure: retain the public URL as a clickable and copyable fallback.
- Network instability: keep screenshots and a complete backup screen recording for the pitch while still demonstrating live functionality whenever possible.

## Verification and acceptance

The final product is accepted when:

1. A seeded hotel user can authenticate and create a campaign.
2. A campaign persists in Supabase with the selected landmarks.
3. The panel displays a QR and public URL.
4. A separate phone opens the URL without authentication.
5. The guest can submit preferences without personal data.
6. AI returns a valid structured route in the normal path.
7. A forced AI failure returns a deterministic valid route.
8. The route opens at least one reusable 3D landmark experience.
9. A scan event increases the real campaign count visible to the partner.
10. RLS checks prove one partner cannot read or update another partner's campaigns.
11. Mobile and desktop browser checks show no blocking console error or horizontal overflow.
12. The final pitch shows the timestamped pre-hackathon baseline and the hackathon delta.

## Explicit non-goals

- Guest accounts or personal profiles.
- Payments, reservations, subscriptions, or invoicing.
- Full hotel property management integration.
- Live turn-by-turn navigation or mandatory geolocation.
- General-purpose chatbot or unrestricted historical Q&A.
- AI-generated historical facts.
- Advanced analytics dashboards.
- Multi-role staff administration.
- File uploads and media CMS.
- Production-grade abuse prevention beyond the hackathon event shape and database policies.
- AR, audio narration, social features, or offline-first synchronization.
