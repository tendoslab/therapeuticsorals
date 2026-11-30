// Cases from the 2026 therapeutics orals, Monday 23 – Thursday 26 November (candidates’ recalls,
// Past Papers/2026 Orals (updated).pdf). Examiners: Monday Elizabeth and Ereeny, then Sophia and Daisy; Tuesday Nicole Carnt
// and Angelica, then Elizabeth and Lily; Wednesday Elizabeth and Angelica, then Ereeny and Rebecca; Thursday Rebecca and
// Nicole Carnt, then Sophia and Lily. Usually one anterior and one glaucoma or neuro case, sometimes a quick case-report
// question first. Sittings that asked the same case are merged, with the days and times in `patient`.
window.CASES.push(
    {
        id: 'r2026-aau-hypopyon',
        category: 'uveitis',
        title: 'Photophobia From Symptoms Alone, Then a Hypopyon',
        theme: 'HLA-B27 Acute Anterior Uveitis',
        years: ['2026'],
        patient: '35-year-old woman, recently moved here (Monday 9:20, 10:00 and 2:00).',
        stem: 'Photophobia, watering and some pain, with blur at distance and near. Two similar episodes last year, treated by an optometrist with drops she can’t name. The examiner gives symptoms only and asks for differentials before showing any photo.',
        steps: [
            {
                phase: '1. Differentials from symptoms',
                type: 'multi',
                question: 'From the symptoms alone (pain, photophobia, watering, blur, recurrent), which differentials must you give?',
                options: [
                    'Acute anterior uveitis',
                    'Acute angle closure',
                    'Microbial keratitis (bacterial, fungal, Acanthamoeba)',
                    'HSV keratitis',
                    'Marginal keratitis / Thygeson’s',
                    'Central serous chorioretinopathy'
                ],
                answers: [0, 1, 2, 3, 4],
                critical: true,
                explain: 'Pain + photophobia + blur is AAU, AAC or keratitis until shown otherwise. Recurrence with drops that “worked” points to steroid-responsive disease: AAU above all.',
                recall: 'The 9:20 candidate gave allergic conjunctivitis, keratitis and CSCR, missed uveitis, then was shown a hypopyon. Allergy doesn’t cause real photophobia or blur, and CSCR isn’t painful. Lead with the sight-threatening anterior causes: AAU, AAC, MK.'
            },
            {
                phase: '2. Photo',
                type: 'reveal',
                text: 'Photo: ciliary flush, a hypopyon, posterior synechiae with an irregular pupil, clear cornea. At the slit lamp: grade 3+ AC cells and flare, no mutton-fat KPs, IOP 12 mmHg, no corneal staining.'
            },
            {
                phase: '3. Diagnosis',
                type: 'mcq',
                question: 'What is the most likely diagnosis?',
                options: [
                    'Non-granulomatous acute anterior uveitis, likely HLA-B27 associated: recurrent, unilateral, hypopyon, fibrin and synechiae.',
                    'Granulomatous anterior uveitis from sarcoidosis: recurrent, unilateral, hypopyon, fibrin, low IOP and broad posterior synechiae.',
                    'Endogenous endophthalmitis: hypopyon, fibrin, flare and synechiae seeded from a blood-borne source in a young adult.',
                    'Acute angle closure with secondary inflammation: synechiae, a mid-dilated irregular pupil, ciliary flush and cells.'
                ],
                answer: 0,
                why: {
                    1: 'Granulomatous disease gives mutton-fat KPs and iris nodules and is usually chronic; none are described.',
                    2: 'Endophthalmitis needs a route in (surgery, trauma, a blood-borne source) and the eye is usually much sicker, with vitritis.',
                    3: 'The IOP is 12 and the angle question hasn’t been raised; a hypopyon is inflammation, not closure.'
                },
                explain: 'Hypopyon + fibrin + recurrent unilateral alternating episodes in a young adult = HLA-B27 AAU until proven otherwise.'
            },
            {
                phase: '4. IOP in uveitis',
                type: 'match',
                question: 'Match the typical IOP to the condition (the 10:00 and 2:00 rooms both asked this).',
                pairs: [
                    { label: 'HLA-B27 AAU', answer: 'Usually low or normal: the inflamed ciliary body makes less aqueous' },
                    { label: 'Herpetic (HSV/VZV) anterior uveitis', answer: 'Often raised: trabeculitis' },
                    { label: 'Posner-Schlossman', answer: 'Very high (40–60) with few cells' },
                    { label: 'Acute angle closure', answer: 'Very high with a closed angle and corneal oedema' }
                ],
                explain: 'A raised IOP in uveitis points to herpetic disease, PSS, trabeculitis, PAS or a steroid response. Low IOP is the usual AAU picture.'
            },
            {
                phase: '5. Work-up',
                type: 'viva',
                question: '“What’s your work-up, and what do you ask about systemically?”',
                points: [
                    'VA, pupils, IOP, slit lamp: grade cells and flare (SUN), KPs (fine vs mutton fat), synechiae, fluorescein (rule out keratitis)',
                    'Dilated fundus exam for intermediate or posterior involvement (and to break synechiae)',
                    'HLA-B27 review: low back pain and morning stiffness (ankylosing spondylitis), psoriasis, IBD (Crohn’s, UC), reactive arthritis (urethritis, recent gut or STI infection)',
                    'Also Behçet’s (mouth and genital ulcers), sarcoid, TB, syphilis, herpes, Lyme',
                    'Recurrent or hypopyon: GP for FBC, ESR, CRP, HLA-B27, syphilis serology, chest X-ray if granulomatous'
                ],
                explain: 'The 2:00 room went deep on HLA-B27 diseases: ankylosing spondylitis, Behçet’s, bowel disease. A review-of-systems mnemonic is fine, but name the diseases.'
            },
            {
                phase: '6. Treatment',
                type: 'mcq',
                question: 'What do you prescribe?',
                options: [
                    'Prednisolone acetate 1% q15min for the first hour, then hourly until cells fall by 2 SUN grades, then a slow taper; atropine 1% bd.',
                    'Fluorometholone 0.1% hourly until the cells fall by 2 SUN grades, then qid for a week and stop; cyclopentolate 1% tds to keep the pupil mobile.',
                    'Prednisolone acetate 1% qid for one week then stop; homatropine 2% at night, since atropine would pull the synechiae tighter in an active eye.',
                    'Dexamethasone 0.1% hourly with oral prednisolone 50 mg via the GP; no cycloplegic, since dilating risks a pressure spike in an inflamed eye.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'FML is too weak to penetrate for grade 3+ AAU, and stopping abruptly causes a rebound.',
                    2: 'qid is too little for grade 3+ cells with a hypopyon, and a cycloplegic breaks synechiae rather than tightening them.',
                    3: 'Oral steroids aren’t first line for unilateral AAU, and a cycloplegic is essential (pain, synechiae, blood–aqueous barrier).'
                },
                explain: 'Atropine: relieves ciliary spasm, breaks and prevents synechiae, and stabilises the blood–aqueous barrier. Prednefrin Forte is prednisolone acetate 1% with phenylephrine 0.12% (a decongestant, too weak to dilate).',
                recall: 'One candidate said “Pred Forte + phenylephrine 0.12%”: that is Prednefrin Forte, which is correct. Another called atropine “synergistic with phenylephrine”. Phenylephrine 2.5% helps break fresh synechiae, but the 0.12% in Prednefrin won’t.'
            },
            {
                phase: '7. Steroid safety check',
                type: 'multi',
                question: 'Before starting the steroid, what must you rule out or check?',
                options: [
                    'Active infection, especially HSV epithelial keratitis or a corneal ulcer',
                    'An epithelial defect (stain the cornea)',
                    'A known steroid responder, or glaucoma',
                    'Baseline IOP',
                    'Systolic blood pressure over 140 mmHg'
                ],
                answers: [0, 1, 2, 3],
                critical: true,
                explain: 'Hypertension isn’t a contraindication to a topical steroid.'
            },
            {
                phase: '8. Review',
                type: 'mcq',
                question: '“So how exactly are you reviewing this?” (the examiner meant the review interval)',
                options: [
                    'Next day (hypopyon), then every 2–7 days on intensive drops checking cells, flare, IOP and synechiae; refer the same day if it worsens or the back of the eye is involved.',
                    'In one week, since steroids take 5–7 days to work and an earlier review only shows unchanged cells; IOP at the end of the course; referral if it hasn’t settled at one month.',
                    'In 4–6 weeks at the end of the taper, to confirm it has resolved and check IOP once; interim visits only if pain returns, since daily visits don’t change management.',
                    'Daily until it has fully resolved, with the taper started only once the AC has been completely free of cells for one week, and IOP checked only at the final visit.'
                ],
                answer: 0,
                why: {
                    1: 'With a hypopyon, a week is too long to discover it is getting worse, and the IOP can rise in days.',
                    2: 'Too long a gap on intensive steroids: you would miss a pressure rise or a worsening eye.',
                    3: 'Daily for the whole course isn’t needed, and IOP must be checked at every visit while on a steroid.'
                },
                explain: 'The 9:20 candidate answered with a review of systems; when asked “how are you reviewing?”, give an interval and what you check. A hypopyon warrants same-day discussion with an ophthalmologist in many guidelines.'
            },
            {
                phase: '9. Posterior involvement',
                type: 'mcq',
                question: '“If there is posterior involvement, what does the ophthalmologist do?”',
                options: [
                    'Sub-Tenon’s or intravitreal steroid, oral steroid or immunosuppression, and vitrectomy for non-clearing vitritis.',
                    'Topical NSAIDs added to the topical steroid, with oral aciclovir prophylaxis and repeated anterior chamber taps.',
                    'Laser peripheral iridotomy to stop iris bombé, then topical steroid alone until the vitritis clears.',
                    'Topical steroid only, since posterior inflammation settles once the anterior chamber is quiet.'
                ],
                answer: 0,
                why: {
                    1: 'Topical drugs don’t reach the posterior segment in useful amounts.',
                    2: 'LPI treats pupil block, not posterior inflammation.',
                    3: 'Topical steroid barely reaches the vitreous and retina.'
                },
                explain: 'Topical drops treat the anterior segment only.'
            }
        ]
    },
    {
        id: 'r2026-oht-to-poag',
        category: 'glaucoma',
        title: 'NCT 29/28, Then a New Arcuate in One Eye',
        theme: 'OHT → Unilateral POAG',
        years: ['2026'],
        patient: '65-year-old man, controlled hypertension (Monday 9:20 with Elizabeth, and 9:40).',
        stem: 'Routine visit. IOP by non-contact tonometry R 29, L 28 mmHg (another room: 29 OU with iCare).',
        steps: [
            {
                phase: '1. NCT reading',
                type: 'mcq',
                question: '“His pressures are 29 and 28 with NCT. What are your thoughts?”',
                options: [
                    'Confirm with Goldmann (the reference standard) and note the time and CCT: NCT varies and tends to read above GAT at higher pressures.',
                    'Accept it: NCT agrees with Goldmann to within 1 mmHg at every pressure, so a repeat would only delay treatment of an IOP that is clearly high.',
                    'Repeat the NCT in a week at the same time of day; Goldmann is only needed when the NCT is over 30 mmHg in one or both eyes.',
                    'Measure with iCare instead: rebound tonometry is independent of corneal thickness, so it gives the true IOP without needing pachymetry.'
                ],
                answer: 0,
                why: {
                    1: 'NCT agreement with GAT is worse at higher pressures, and decisions should rest on GAT.',
                    2: 'Any reading that would change management should be confirmed with GAT, not just those over 30.',
                    3: 'iCare is also affected by corneal thickness and rigidity.'
                },
                explain: 'Here GAT was 25 OU.'
            },
            {
                phase: '2. History and work-up',
                type: 'viva',
                question: '“What would you like to know, and what’s your work-up?”',
                points: [
                    'Family history (first-degree), ethnicity, steroid use (all routes), eye trauma or surgery',
                    'Vascular: BP tablets and when taken, migraine, Raynaud’s, sleep apnoea; asthma/COPD and heart rate before a beta blocker',
                    'VA, pupils (RAPD), colour vision (neuro and medicolegal)',
                    'GAT with time, CCT, gonioscopy (open angle; secondary causes: PXF, pigment, recession)',
                    'Dilated disc and RNFL, OCT RNFL + GCL, 24-2 field (two reliable baselines)'
                ],
                explain: 'He was “perfectly healthy”, with normal discs (CD 0.4), OCT and fields at first.'
            },
            {
                phase: '3. CCT 550',
                type: 'mcq',
                question: 'GAT 25 OU, angles open, discs CD 0.4, fields and OCT normal. CCT is 550 µm. Diagnosis, and will you treat?',
                options: [
                    'OHT OU. CCT 550 is about average, so 25 is roughly accurate. Moderate risk (age 65, IOP 25, small cups): monitor 6-monthly or discuss treating.',
                    'OHT OU. CCT 550 is thick, so the true IOP is nearer 20 and he is low risk; treatment is only indicated once the IOP reaches 30, which is the OHTS cut-off.',
                    'POAG OU. An IOP of 25 with a CCT of 550 means damage is inevitable within 5 years, so start a PGA in both eyes today and refer within 4 months.',
                    'Glaucoma suspect OU. CCT 550 is thin, so the true IOP is nearer 30, which makes him very high risk; refer urgently to an ophthalmologist for SLT.'
                ],
                answer: 0,
                why: {
                    1: '550 µm is close to the population average (~540–555), not thick; OHTS has no IOP-30 cut-off for treatment.',
                    2: 'Without disc, RNFL or field damage it is OHT, not POAG, and most OHT never converts.',
                    3: '550 µm isn’t thin; OHTS’s highest-risk group was 555 µm or less.'
                },
                explain: 'OHTS risk factors for conversion: older age, higher IOP, thinner CCT (≤555 µm), larger vertical CD, higher PSD; disc haemorrhage 4–6×. Thin CCT roughly triples the risk (≤555 vs >588 µm). Use the OHTS/EGPS 5-year risk to decide.',
                recall: 'The 9:20 candidate said “average is 535, so 550 is thick and IOP is overestimated” and “I wouldn’t treat as IOP is under 30”. 550 is about average, and 30 isn’t an OHTS threshold. In the 9:40 room the CCT was 515 (thin): then the IOP is under-read and his risk is higher, which favours treating.'
            },
            {
                phase: '4. Field defect',
                type: 'reveal',
                text: 'He returns: a repeatable superior arcuate defect in the right eye, with matching inferior RNFL loss on OCT. MD −2 dB, nothing within the central 10°. The left eye is unchanged.'
            },
            {
                phase: '5. Diagnosis and stage',
                type: 'mcq',
                question: 'What is the diagnosis and stage?',
                options: [
                    'Right early POAG (structure–function agreement, MD better than −6 dB, fixation spared); left OHT.',
                    'Right moderate POAG (any arcuate defect is moderate under Hodapp); left early POAG by association.',
                    'Bilateral OHT: one field defect isn’t enough, so repeat in 12 months before changing the diagnosis.',
                    'Right NTG, since the IOP of 25 is within the normal range once corrected for the thick cornea.'
                ],
                answer: 0,
                why: {
                    1: 'Hodapp stages on MD and the central points, not on the shape; and the left eye has no damage.',
                    2: 'A repeatable defect with matching OCT loss is glaucoma; waiting a year wastes the chance to treat early.',
                    3: '25 mmHg is above the normal range, and the CCT is average, not thick.'
                },
                explain: 'Early: MD better than −6 dB with no point within the central 10° affected (RANZCO/Hodapp).'
            },
            {
                phase: '6. Treatment',
                type: 'multi',
                question: '“How will you treat?” Select all that apply.',
                options: [
                    'PGA (latanoprost 0.005% one drop nocte) if no contraindications, or SLT first-line',
                    'Target about 25% lower (EMGT) for early POAG',
                    'Refer to an ophthalmologist within 4 months of starting treatment (OBA)',
                    'Review IOP in 4–6 weeks with an adherence and drop-technique check',
                    'Oral acetazolamide through the GP to cover him until the ophthalmologist sees him'
                ],
                answers: [0, 1, 2, 3],
                explain: 'Acetazolamide isn’t for chronic glaucoma.'
            },
            {
                phase: '7. SLT',
                type: 'mcq',
                question: '“What do you know about SLT?”',
                options: [
                    'A Q-switched 532 nm laser targets pigmented TM cells without thermal damage, triggering remodelling that improves outflow. LiGHT: 74% drop-free at 3 years; repeatable.',
                    'An argon laser burns the meshwork to shrink it and pull the intertrabecular spaces open. LiGHT: 74% drop-free at 3 years, but it can’t be repeated because of scarring.',
                    'A Nd:YAG laser cuts a hole in the peripheral iris to let aqueous bypass the pupil. LiGHT: 74% drop-free at 3 years, and it works best in angle closure.',
                    'A diode laser destroys part of the ciliary body to cut aqueous production. LiGHT: 74% drop-free at 3 years, but it’s reserved for refractory glaucoma.'
                ],
                answer: 0,
                why: {
                    1: 'That is ALT, which scars the meshwork and is hard to repeat. SLT spares the surrounding tissue.',
                    2: 'That is laser peripheral iridotomy, for angle closure.',
                    3: 'That is cyclophotocoagulation, for refractory glaucoma.'
                },
                explain: 'SLT lowers IOP by about 20–30%; it works less well at a low baseline IOP or in angle recession.'
            },
            {
                phase: '8. One eye or both?',
                type: 'mcq',
                question: '“Will you treat unilaterally or bilaterally?”',
                options: [
                    'Either, if justified: treat the POAG eye, and the OHT eye too if its risk is high (OHTS halved conversion); this also avoids asymmetric PGA effects.',
                    'Right eye only: OHTS showed that treating OHT doesn’t change the risk of conversion, so drops in the left eye would add side effects for no benefit.',
                    'Both eyes, always: once one eye has POAG the fellow eye is defined as POAG too, so they must get identical treatment and an identical target.',
                    'Left eye only at first, to use it as a control: a one-eye trial shows how well the drug works before committing the damaged eye to it.'
                ],
                answer: 0,
                why: {
                    1: 'OHTS showed treatment roughly halved 5-year conversion (9.5% → 4.4%).',
                    2: 'The fellow eye has no damage, so it is OHT, not POAG; its treatment depends on its own risk.',
                    3: 'The damaged eye must be treated; one-eye trials are no longer favoured because the eyes don’t respond symmetrically.'
                },
                explain: 'The examiner wanted a reasoned answer. Unilateral PGA gives asymmetric iris colour, lashes and periorbital changes.'
            }
        ]
    },
    {
        id: 'r2026-hsv-atopic',
        category: 'cornea',
        title: 'Atopic Woman With an Irritated Red Eye',
        theme: 'HSV Epithelial → Stromal and Endothelial Disease',
        years: ['2026'],
        patient: '45-year-old woman with atopy (hay fever, allergies) and dry eye, no contact lenses (Monday 9:40, 10:20, and parts of 1:00 and 2:00).',
        stem: 'One week of discomfort, redness and irritation in the left eye.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“What will you ask?”',
                points: [
                    'Onset, duration, pain, photophobia, discharge, blur, itch',
                    'Past episodes and cold sores; skin rash or tingling on the forehead or nose (zoster)',
                    'Contact lenses, trauma, foreign body',
                    'Drops used (especially steroids) and other medicines; immune status',
                    'Atopy matters: eczema and atopic disease raise the risk of severe, bilateral HSV'
                ],
                explain: 'Atopy is the clue the examiner built in.'
            },
            {
                phase: '2. Photo',
                type: 'reveal',
                text: 'Photo: a branching epithelial lesion staining with fluorescein; the examiner asks you to describe it. Corneal sensation is reduced. No skin rash.'
            },
            {
                phase: '3. HSV or HZO?',
                type: 'mcq',
                question: 'How do you tell an HSV dendrite from a zoster pseudodendrite?',
                options: [
                    'HSV: a true ulcer with terminal bulbs that stains well. HZO: raised “painted-on” pseudodendrites without bulbs that stain poorly, plus a dermatomal rash.',
                    'HSV: raised plaques without terminal bulbs that stain poorly with fluorescein. HZO: a true ulcer with terminal bulbs that stains brightly, and the rash crosses the midline.',
                    'HSV: always bilateral, with a rash that crosses the vertical midline. HZO: unilateral, with a true dendritic ulcer that has terminal bulbs and stains brightly.',
                    'They can’t be told apart clinically, so a corneal scrape for PCR is needed before any treatment is started in either case.'
                ],
                answer: 0,
                why: {
                    1: 'This reverses the two: HSV has the terminal bulbs.',
                    2: 'Zoster respects the vertical midline; HSV is usually unilateral.',
                    3: 'They usually can be told apart at the slit lamp, and treatment shouldn’t wait for PCR.'
                },
                explain: 'Hutchinson’s sign (vesicles on the tip of the nose, nasociliary nerve) predicts eye involvement in zoster. A 10:20 candidate called this HZO: with no rash and clear bulbs, HSV is the answer.'
            },
            {
                phase: '4. Epithelial treatment',
                type: 'mcq',
                question: 'What is your treatment for HSV epithelial keratitis?',
                options: [
                    'Aciclovir 3% ointment 5×/day until healed plus a few days (usually 7–14 days), or oral aciclovir 400 mg 5×/day; ± debridement; no steroid; review in 2–3 days.',
                    'Aciclovir 3% ointment 5×/day for 5 days exactly, then stop whether healed or not, adding FML 0.1% qid to reduce the scarring from the dendrite once the antiviral course has finished.',
                    'Prednisolone acetate 1% qid under oral aciclovir cover to stop the immune response, since the dendrite itself is an immune reaction and settles once the inflammation is controlled.',
                    'Chloramphenicol 0.5% qid with a bandage contact lens, since HSV epithelial disease is self-limiting and the main risk is secondary bacterial infection of the ulcer.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'A fixed 5 days can be too short, and a steroid isn’t added for epithelial disease.',
                    2: 'Steroids are contraindicated in active epithelial HSV: the dendrite is live virus.',
                    3: 'This doesn’t treat the virus.'
                },
                explain: 'Don’t continue topical aciclovir much past 3 weeks (epithelial toxicity). Ganciclovir 0.15% gel 5×/day is an alternative. The 9:40 candidate said “5×/day for 5 days”: say “until healed”.'
            },
            {
                phase: '5. Recurrence and stromal risk',
                type: 'mcq',
                question: '“What’s the recurrence rate at 1 and 5 years, and how often does it become stromal?”',
                options: [
                    'About 10% at 1 year and 40% at 5 years (Liesegang), rising with each episode; about 1 in 4–5 people with ocular HSV get stromal disease.',
                    'About 50% at 1 year and nearly 100% at 5 years, since HSV recurs with every cold sore; around 75% of patients go on to stromal disease.',
                    'About 1% at 1 year and about 5% at 5 years, since the first attack gives lasting immunity; stromal disease follows in under 1% of patients.',
                    'Recurrence is about 10% at 1 year but falls with time; stromal disease only follows epithelial disease if a steroid was used.'
                ],
                answer: 0,
                why: {
                    1: 'Far too high: most patients don’t recur within a year.',
                    2: 'Too low: the risk keeps rising with time and with each recurrence.',
                    3: 'Recurrence risk rises with time, and stromal disease is immune-mediated and happens without steroid misuse.'
                },
                explain: 'Recurrence ~10% at 1 year, ~23% at 2, ~40% at 5, ~63% at 20 (Liesegang 1989). HEDS II: aciclovir 400 mg bd for a year cut any ocular HSV from 32% to 19% and stromal from 28% to 14%.'
            },
            {
                phase: '6. Stromal and endothelial disease',
                type: 'match',
                question: 'Match each HSV form to its treatment (the 10:20 room asked all of these).',
                pairs: [
                    { label: 'Non-necrotising (immune) stromal keratitis, no ulcer', answer: 'Topical steroid tapered slowly over weeks to months, with oral antiviral prophylaxis (aciclovir 400 mg bd) (HEDS)' },
                    { label: 'Stromal keratitis with an epithelial defect', answer: 'Antiviral at treatment dose; hold or reduce the steroid until the epithelium heals; refer' },
                    { label: 'Necrotising stromal keratitis', answer: 'Live virus + inflammation: oral antiviral at treatment dose, cautious steroid, refer urgently (melt and perforation risk)' },
                    { label: 'Endotheliitis (disciform)', answer: 'Topical steroid with oral antiviral (aciclovir 400 mg 5×/day or valaciclovir); watch IOP (trabeculitis)' }
                ],
                explain: 'The two stromal types: non-necrotising (immune, interstitial) and necrotising (viral invasion). Endotheliitis: disc-shaped stromal oedema with KPs beneath it, sometimes raised IOP.'
            }
        ]
    },
    {
        id: 'r2026-rnfl-normal-iop',
        category: 'glaucoma',
        title: 'Wedge Defect, IOP 15, Clear Field',
        theme: 'Pre-perimetric NTG and Ocular Perfusion',
        years: ['2026'],
        patient: '75–85-year-old woman with diabetes and hypertension, both on medication; no symptoms (Monday 10:00 and 10:20; Tuesday 2:40 with Elizabeth, a 78-year-old whose mother had glaucoma).',
        stem: 'Disc photo: CD about 0.8, rim thinning, a superior (and in one room also inferior) RNFL wedge defect in one eye. The other eye is normal.',
        steps: [
            {
                phase: '1. Work-up',
                type: 'viva',
                question: '“What’s your work-up?”',
                points: [
                    'Full glaucoma work-up: GAT with time of day, CCT, gonioscopy, OCT RNFL + GCL, 24-2 and 10-2 fields',
                    'Colour vision, pupils (RAPD), motility: screen for a compressive or other neuropathy',
                    'Look for pallor out of proportion to cupping',
                    'Blood pressure, and when the BP tablets are taken'
                ],
                explain: 'IOP 15, CCT 545–550, open angles, field completely clear, OCT confirms the wedge.'
            },
            {
                phase: '2. Differentials',
                type: 'multi',
                question: 'IOP 15, CCT 550, clear field, OCT-confirmed wedge in one eye. What are your differentials?',
                options: [
                    'Pre-perimetric (normal-tension) glaucoma',
                    'Old branch retinal artery occlusion',
                    'Previous NAION or other ischaemic optic neuropathy',
                    'Compressive optic neuropathy',
                    'Old trauma, or a past steroid or IOP spike',
                    'Myelinated nerve fibres'
                ],
                answers: [0, 1, 2, 3, 4],
                explain: 'In a diabetic, hypertensive elderly woman, a single wedge in one eye can be an old BRAO. Myelinated fibres look white and feathery, the opposite of a dark wedge.'
            },
            {
                phase: '3. Phasing',
                type: 'mcq',
                question: '“You want to know if her IOP changes through the day. How?”',
                options: [
                    'Diurnal phasing (IOP every 2–3 h) or a water-drinking test: about 1 L in 5 min, then IOP every 15 min for 45–60 min; a big rise suggests poor outflow.',
                    'One IOP reading at 8 pm, since IOP is always highest at night when lying down; if that is under 21, the daytime pressures need no further measurement.',
                    'A water-drinking test of 250 mL over 30 minutes, with a single IOP check at 2 hours; any rise at all confirms glaucoma and is an indication to treat.',
                    'Ask her to stop her BP tablets for a week and repeat the IOP, since antihypertensives lower IOP and mask the true daytime pressure.'
                ],
                answer: 0,
                why: {
                    1: 'One reading misses the peak, and clinic readings can’t capture supine night-time IOP.',
                    2: 'Too little water and the wrong timing; a small rise is normal.',
                    3: 'Never stop BP tablets for an eye test; and systemic BP drugs barely mask IOP.'
                },
                explain: 'A rise of roughly 6 mmHg or more is usually taken as significant. The 10:20 candidate asked whether it really is 1 L: yes, roughly 800 mL–1 L, drunk within 5 minutes.'
            },
            {
                phase: '4. Review',
                type: 'mcq',
                question: 'Pressures are normal and nothing changes. How do you review her?',
                options: [
                    'Glaucoma suspect: repeat field and OCT for baselines, then review 3–6-monthly for a year to measure change; treat if it progresses.',
                    'Discharge her to routine 2-yearly checks, since without any field defect and with an IOP of 15 there is no glaucoma to monitor.',
                    'Start a PGA today in both eyes, since a wedge defect is glaucoma and normal-tension glaucoma always progresses if left untreated.',
                    'Refer urgently for an MRI before any further glaucoma testing, since a wedge defect with a normal IOP is always neurological.'
                ],
                answer: 0,
                why: {
                    1: 'Structural damage with risk factors needs close monitoring; 2 years is far too long.',
                    2: 'CNTGS: about half of untreated NTG didn’t progress over 5 years, so treat on risk or documented progression.',
                    3: 'A wedge that respects the horizontal raphe is typical of glaucoma; MRI is for atypical features.'
                },
                explain: 'Both candidates guessed 3-monthly; that is reasonable.'
            },
            {
                phase: '5. Progression at normal IOP',
                type: 'mcq',
                question: 'At 1 year the IOPs are fine but the RNFL keeps thinning (field still clear). The examiner probes her systemic conditions and the time of day. Why might this be?',
                options: [
                    'Low ocular perfusion pressure (BP minus IOP), worst at night when BP dips, more so with evening BP tablets; diabetes adds to it.',
                    'Her cerebrospinal fluid pressure is higher than her IOP, which pushes the lamina forward and compresses the axons at the rim.',
                    'Her diabetes raises the IOP only in the late afternoon, which clinic readings miss because they are always taken in the morning.',
                    'The OCT is wrong: steady RNFL thinning with a clear field and normal IOP is always artefact from cataract, floaters or poor scans.'
                ],
                answer: 0,
                why: {
                    1: 'It’s the reverse: a low CSF pressure (a bigger pressure gradient across the lamina) is the proposed NTG risk. Perfusion pressure is BP minus IOP.',
                    2: 'Diabetes doesn’t cause a daytime IOP pattern; clinic readings miss night-time IOP and BP dips.',
                    3: 'Consistent, progressive thinning in the wedge’s location is real; artefact gives patchy, inconsistent changes.'
                },
                explain: 'Ocular perfusion pressure ≈ BP − IOP. Nocturnal hypotension, especially with evening antihypertensives, is a known NTG risk factor. Supine IOP is also higher at night.'
            },
            {
                phase: '6. What to change',
                type: 'multi',
                question: '“How would you reduce her risk?” Select all that apply.',
                options: [
                    'Ask the GP to move the antihypertensive to the morning and avoid over-treating BP',
                    'Lower IOP anyway: target 30% from baseline (CNTGS), PGA nocte first',
                    'Brimonidine as a second agent (LoGTS); avoid timolol at night',
                    'Refer to an ophthalmologist to confirm the diagnosis and within 4 months of starting treatment',
                    'Ask the GP to raise her BP target to over 160 systolic'
                ],
                answers: [0, 1, 2, 3],
                explain: 'Coordinate with the GP rather than asking for a specific high BP.',
                recall: 'The 10:00 candidate named CNTGS as the study that found disc haemorrhage a risk factor: correct (CNTGS: female, migraine, disc haemorrhage). The 10:20 candidate offered trabeculectomy: that is the ophthalmologist’s option once drops and SLT haven’t worked.'
            },
            {
                phase: '7. Course of NTG',
                type: 'mcq',
                question: 'Tuesday’s 2:40 room ended: “Is NTG fast or slow progressing compared with POAG? What field defect would you expect?”',
                options: [
                    'Usually slow (about half of untreated eyes showed no progression over 5 years in CNTGS); dense paracentral defects close to fixation are typical.',
                    'Faster than POAG in nearly every patient, because normal pressures mean the nerve is weaker to begin with; diffuse peripheral constriction is typical.',
                    'The same rate as POAG in every patient, because IOP plays no part in NTG at all; enlarged blind spots are the typical early field defect.',
                    'It never progresses once found, because the damage happened in the past from an old vascular event; altitudinal defects are typical.'
                ],
                answer: 0,
                why: {
                    1: 'Most NTG is slow, though some patients progress quickly; paracentral loss, not diffuse constriction, is typical.',
                    2: 'CNTGS showed lowering IOP 30% slowed NTG, so pressure does matter.',
                    3: 'NTG does progress in many patients, which is why it is treated and monitored.'
                },
                explain: 'Slow on average, but rates vary widely; disc haemorrhages, female sex and migraine predicted progression in CNTGS. Paracentral defects make a 10-2 worthwhile.'
            }
        ]
    },
    {
        id: 'r2026-cl-bk',
        category: 'cornea',
        title: 'Sunglasses at 5 pm, Slept in Her Lenses',
        theme: 'CL-Related Bacterial Keratitis',
        years: ['2026'],
        patient: '24-year-old woman (Monday 11:20; the 12:00 room asked the same case: pain and photophobia after sleeping in lenses).',
        stem: 'Comes in wearing sunglasses at 5 pm with pain and photophobia, first time.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“What other history?”',
                points: [
                    'Contact lenses: type, wearing schedule, sleeping in them, water exposure (showering, swimming), solutions and case hygiene',
                    'Vision, discharge, onset and progression',
                    'Trauma, foreign body, vegetative matter',
                    'Self-treatment and drops so far',
                    'Medical history, medicines, allergies'
                ],
                explain: 'She wears daily disposables and slept in them.'
            },
            {
                phase: '2. Differentials',
                type: 'multi',
                question: 'Main differentials?',
                options: [
                    'CL-related bacterial keratitis',
                    'Acanthamoeba or fungal keratitis',
                    'CLPU or a sterile infiltrate',
                    'Acute anterior uveitis',
                    'Acute angle closure',
                    'Allergic conjunctivitis'
                ],
                answers: [0, 1, 2, 3, 4],
                explain: 'Allergy itches; it doesn’t cause pain and photophobia.'
            },
            {
                phase: '3. Findings',
                type: 'reveal',
                text: 'Photo: a central-paracentral ulcer with a dense infiltrate (1.5 mm), overlying staining, surrounding oedema, AC reaction. Angles deep (Van Herick normal), no corneal oedema elsewhere.'
            },
            {
                phase: '4. Treatment',
                type: 'mcq',
                question: '“The ulcer is 1.5 mm. How do you treat it?”',
                options: [
                    'Ciprofloxacin 0.3% q15min for the first hours, then hourly day and night for 24–48 h, tapering by response; atropine 1% bd; no lenses; review in 24 h.',
                    'Chloramphenicol 0.5% qid with ointment at night; cyclopentolate 1% tds; continue daily disposables once the pain settles; review in one week to check the scar.',
                    'Ciprofloxacin 0.3% qid with prednisolone acetate 1% qid from day one to limit the scar (SCUT); no cycloplegic; review in 3 days.',
                    'Refer to hospital the same day for fortified cefazolin and tobramycin before any treatment, since every CL ulcer needs fortified drops and a scrape.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Chloramphenicol misses Pseudomonas, the key CL pathogen, and qid is far too infrequent.',
                    2: 'SCUT doesn’t support a steroid from day one; it is added later, if at all, by an ophthalmologist.',
                    3: 'A small ulcer away from the axis can be treated with a fluoroquinolone and close review; large, deep or central ones go for fortified drops.'
                },
                explain: 'She asked “including overnight?”: yes, hourly drops continue overnight for the first day or two. Atropine also relieves ciliary spasm.'
            },
            {
                phase: '5. Not improving at 24–48 h',
                type: 'mcq',
                question: '“She returns at 24 h (48 h in the 12:00 room) and isn’t improving. What now?”',
                options: [
                    'Judge by infiltrate, epithelial defect and AC, not symptoms: if worse, refer same day for culture and fortified drops; if unchanged, review in 24 h.',
                    'Switch to chloramphenicol 0.5% hourly, since failing at 24 h proves fluoroquinolone resistance; review in 48 h and refer only if it then perforates.',
                    'Add prednisolone acetate 1% qid to dampen the immune response, which is why the ulcer isn’t improving yet; review in 48 h to judge the steroid.',
                    'Stop all drops for 24 h so a scrape taken off antibiotics gives an accurate culture, then restart with the antibiotic the culture result supports.'
                ],
                answer: 0,
                why: {
                    1: 'One day of non-response doesn’t prove resistance, and chloramphenicol is weaker against Pseudomonas.',
                    2: 'A steroid in a worsening untreated-organism ulcer is dangerous.',
                    3: 'Never stop treatment in a worsening ulcer; a scrape can still be taken on treatment.'
                },
                explain: 'Ulcers can look worse at 24 h as toxins act; don’t panic, but don’t sit on a worsening ulcer.'
            },
            {
                phase: '6. Lab and fortified',
                type: 'multi',
                question: 'Which statements are correct?',
                options: [
                    'Only about half of corneal cultures come back positive (lower once antibiotics have started)',
                    'Acanthamoeba is confirmed by culture (non-nutrient agar with E. coli), PCR or histology; confocal microscopy is strongly supportive',
                    'Fortified drops are indicated for large (over ~2–3 mm), deep, central or non-responding ulcers',
                    'SCUT: adding a steroid after 48 h made no overall difference, but helped central ulcers with poor vision',
                    'A negative culture rules out bacterial keratitis'
                ],
                answers: [0, 1, 2, 3],
                explain: 'Culture is often negative, so treat clinically.',
                recall: 'The candidate said confocal microscopy is the definitive test for Acanthamoeba. It is a fast, strongly supportive test; the definitive tests are culture, PCR or histology.'
            },
            {
                phase: '7. When to send to hospital',
                type: 'multi',
                question: '“When do you refer to hospital?” (12:00 room)',
                options: [
                    'Ulcer over about 2–3 mm, or central or paracentral',
                    'Deep stromal involvement, thinning or perforation risk',
                    'Hypopyon or marked AC reaction',
                    'Suspected Acanthamoeba or fungal keratitis',
                    'Worse at 24–48 h on treatment, or not improving',
                    'Any CL wearer with a small peripheral infiltrate and no staining'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'A small peripheral infiltrate with no staining is more likely CLPU or sterile, managed in practice with close review.' },
                explain: 'The “1-2-3 rule”: 1+ cells, 2 mm infiltrate, 3 mm from the centre: meet any and it goes for scraping and fortified drops. A small peripheral infiltrate without staining is more likely CLPU or a sterile infiltrate.'
            },
            {
                phase: '8. Bacterial, Acanthamoeba or fungal',
                type: 'match',
                question: '“How do you tell MK from Acanthamoeba and fungal keratitis?” (12:00 room)',
                pairs: [
                    { label: 'Bacterial (Pseudomonas)', answer: 'Rapid onset over 1–2 days, dense suppurative infiltrate, mucopurulent discharge, often a hypopyon' },
                    { label: 'Acanthamoeba', answer: 'Pain out of proportion to signs, radial perineuritis, ring infiltrate later; water exposure; slow course' },
                    { label: 'Fungal', answer: 'Feathery margins, satellite lesions, dry raised infiltrate; vegetative trauma; slow course' }
                ],
                distractors: ['Dendritic ulcer with terminal bulbs and reduced corneal sensation'],
                explain: 'Suspect Acanthamoeba or fungus when the ulcer doesn’t respond to antibiotics. The dendrite is HSV.'
            }
        ]
    },
    {
        id: 'r2026-ntg-raynauds',
        category: 'glaucoma',
        title: 'IOP 17/18, Raynaud’s, Big Cups',
        theme: 'Normal-Tension Glaucoma',
        years: ['2026'],
        patient: '50-year-old woman with diabetes and Raynaud’s (Monday 11:20).',
        stem: 'IOP 17 and 18 mmHg. Large cups in medium-sized discs.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“What other history?”',
                points: [
                    'Vascular dysregulation: migraine, cold hands, sleep apnoea, low BP or BP tablets at night',
                    'Family history, and whether first-degree (her aunt isn’t: a weaker risk factor)',
                    'Ethnicity (Japanese and East Asian: higher NTG rates)',
                    'Steroids, past trauma, past uveitis, past blood loss or shock',
                    'Neurological symptoms: headaches, vision changes'
                ],
                explain: 'The candidate forgot ethnicity and had to be pushed for age.'
            },
            {
                phase: '2. Risk factors',
                type: 'multi',
                question: 'Which are risk factors for NTG and its progression?',
                options: [
                    'Female sex',
                    'Migraine and Raynaud’s (vasospasm)',
                    'Disc haemorrhage',
                    'Older age (risk climbs steeply over 70–80)',
                    'Japanese or East Asian ethnicity',
                    'Sleep apnoea and nocturnal hypotension',
                    'Hyperopia'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                explain: 'Myopia, not hyperopia, is the glaucoma risk factor. CNTGS: female sex, migraine and disc haemorrhage predicted progression.'
            },
            {
                phase: '3. Findings',
                type: 'reveal',
                text: 'CCT normal, angles open. OCT: rim thinning both eyes, superior and inferior RNFL wedges R>L. Fields: right clear but unreliable; left inferonasal step matching the RNFL loss.'
            },
            {
                phase: '4. Diagnosis',
                type: 'mcq',
                question: 'What is the diagnosis?',
                options: [
                    'Left NTG (structure–function agreement); right glaucoma suspect or pre-perimetric glaucoma: repeat the unreliable field before deciding.',
                    'Bilateral NTG: the right eye’s field is clear only because it was unreliable, so diagnose it the same as the left without retesting.',
                    'Bilateral OHT: the IOPs are over 15, so the damage is pressure-related, and NTG needs an IOP under 12.',
                    'Bilateral optic neuritis: a young-ish woman with bilateral RNFL loss needs an MRI before any glaucoma diagnosis.'
                ],
                answer: 0,
                why: {
                    1: 'Repeat an unreliable field before drawing conclusions.',
                    2: 'NTG means IOP always in the normal range (up to 21), not under 12; and OHT has no damage.',
                    3: 'Optic neuritis is painful with acute vision loss and pallor, not slowly enlarging cups.'
                },
                explain: 'The candidate asked if OCT is good for judging the rim and said stereoscopic disc viewing is better: OCT measures RNFL and GCL well, but rim assessment still needs a clinical look at disc size and colour.'
            },
            {
                phase: '5. Ruling out a neuro cause',
                type: 'multi',
                question: '“What else could it be, and how would you rule it out?” Select all that apply.',
                options: [
                    'Compressive lesion (pituitary, meningioma): pallor beyond cupping, defects respecting the vertical midline → MRI via GP',
                    'Previous NAION or AAION (GCA), and LHON in younger patients',
                    'Colour vision (red cap desaturation, D-15, Ishihara) and RAPD',
                    'Burnt-out PDS, PXF, past steroids, missed IOP peaks (phasing)',
                    'Allergic conjunctivitis'
                ],
                answers: [0, 1, 2, 3],
                critical: true,
                explain: 'NTG is a diagnosis of exclusion. The candidate felt this part “went downhill”: name compressive lesions, ischaemic neuropathy and LHON.'
            },
            {
                phase: '6. Treatment',
                type: 'mcq',
                question: '“How do you treat?”',
                options: [
                    'Treat despite normal IOP: target 30% from baseline (CNTGS); latanoprost 0.005% nocte if no contraindications; refer within 4 months.',
                    'Don’t treat: her IOP is already normal, so lowering it further can’t help; manage her Raynaud’s with the GP and review yearly.',
                    'Timolol 0.5% at night as first line, since it covers the nocturnal IOP peak in NTG; target 15% lower; refer if it progresses.',
                    'Oral acetazolamide long term through the GP, since drops can’t lower an IOP that is already in the teens; review monthly.'
                ],
                answer: 0,
                why: {
                    1: 'CNTGS showed that 30% lowering cut progression from 35% to 12% even at normal IOP.',
                    2: 'Night-time timolol can worsen nocturnal hypotension and perfusion.',
                    3: 'Acetazolamide isn’t a long-term glaucoma drug and topical drugs work.'
                },
                explain: 'She has damage in one eye and risk factors: treat.'
            },
            {
                phase: '7. Thinning at target',
                type: 'mcq',
                question: 'At 1 year the IOPs are at target but the RNFL keeps thinning. What now?',
                options: [
                    'The target was too high: lower it 20% more after checking adherence; add brimonidine (LoGTS) or SLT, raise night-time BP with the GP, refer.',
                    'Switch latanoprost to timolol: LoGTS found timolol protected the nerve better than brimonidine, and timolol is cheaper and well tolerated at night.',
                    'Stop treatment: thinning at target proves the drops aren’t working, so the damage isn’t glaucoma; refer for an MRI instead.',
                    'Keep everything the same: RNFL thinning is normal ageing, and only a repeatable field change counts as progression in NTG.'
                ],
                answer: 0,
                why: {
                    1: 'LoGTS found the opposite: less field progression on brimonidine (about 9% vs 39%).',
                    2: 'Progression at target means the target was too high, not that the diagnosis was wrong.',
                    3: 'Ageing loss is small (~0.5 µm a year); localised progressive thinning is real progression.'
                },
                explain: 'Switching latanoprost to bimatoprost is also reasonable: bimatoprost (a prostamide) lowers IOP about 1–2 mmHg more but causes more hyperaemia.',
                recall: 'The candidate said “LoGTS showed timolol > brimonidine”. It was the reverse. Also asked: why bimatoprost? A different (prostamide) receptor profile, slightly more lowering, more redness.'
            },
            {
                phase: '8. CAI contraindications',
                type: 'multi',
                question: 'Contraindications or cautions for a topical CAI?',
                options: [
                    'Sulfonamide allergy',
                    'Compromised corneal endothelium (Fuchs, graft)',
                    'Severe renal impairment',
                    'Asthma',
                    'Bradycardia'
                ],
                answers: [0, 1, 2],
                explain: 'Asthma and bradycardia are beta-blocker contraindications.'
            }
        ]
    },
    {
        id: 'r2026-clpu',
        category: 'cornea',
        title: 'Sore Eye After Sleeping in Monthlies',
        theme: 'CLPU → Possible Bacterial Keratitis',
        years: ['2026'],
        patient: '32-year-old man (Monday 1:00, Sophia and Daisy).',
        stem: 'Right eye red and sore. The first photo shows almost nothing: conjunctival hyperaemia and a clear cornea.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“What history questions would you ask, and why?”',
                points: [
                    'CL wear: type and replacement (monthly, near the end of the month), slept in them last night',
                    'Pain level (just sore), photophobia, vision',
                    'Discharge (rule out MK: purulent, yellow in MK; watery here) and lid crusting',
                    'Itch (allergy), self-treatment (lubricants helped)',
                    'Better since removing the lenses this morning?'
                ],
                explain: 'Mild symptoms, improving after removal, slept in lenses: a CL inflammatory event rather than infection.'
            },
            {
                phase: '2. Findings',
                type: 'reveal',
                text: 'VA, pupils and IOP normal. Fluorescein: a small peripheral infiltrate under intact or minimally staining epithelium, little AC reaction.'
            },
            {
                phase: '3. Diagnosis',
                type: 'mcq',
                question: 'What is your final diagnosis?',
                options: [
                    'CLPU: a small round peripheral infiltrate with little staining after overnight wear; mild symptoms that ease with the lens out.',
                    'Bacterial keratitis: any infiltrate in a lens wearer is MK until a culture proves otherwise, whatever its size or symptoms.',
                    'CLARE: an acute red eye on waking, with diffuse small infiltrates and no epithelial staining, after overnight wear.',
                    'Marginal keratitis: an infiltrate with a clear zone at the limbus, caused by his staphylococcal blepharitis and lid crusting.'
                ],
                answer: 0,
                why: {
                    1: 'Small, peripheral, minimal staining, mild and improving symptoms: these favour CLPU; treat cautiously and review.',
                    2: 'CLARE wakes the patient with pain and gives diffuse infiltrates; this is a single focal one.',
                    3: 'Possible given the crusting, but the overnight lens wear and the single peripheral lesion fit CLPU better.'
                },
                explain: 'CLPU: peripheral, under 1 mm, round, minimal staining, mild symptoms.'
            },
            {
                phase: '4. Management',
                type: 'multi',
                question: 'Management?',
                options: [
                    'Stop lens wear until resolved',
                    'Prophylactic antibiotic (e.g. chloramphenicol 0.5% or ciprofloxacin 0.3% qid)',
                    'Review the next day: expect improvement or at least no worsening',
                    'Refit or change to daily wear only, no sleeping in lenses',
                    'Prednisolone acetate 1% qid from today'
                ],
                answers: [0, 1, 2, 3],
                explain: 'A steroid waits until infection is excluded.'
            },
            {
                phase: '5. Worse next day',
                type: 'mcq',
                question: '“He comes back and it’s worse. Next step?”',
                options: [
                    'Treat as bacterial keratitis: ciprofloxacin 0.3% q15min for 6 h then hourly incl. overnight, cycloplegic, review in 24 h.',
                    'Continue ciprofloxacin qid and review in a week, since CLPU always looks worse on day 2 before it starts to settle.',
                    'Add FML 0.1% qid to the ciprofloxacin to settle the immune response that is making the infiltrate worse; review in 3 days.',
                    'Swab the eye, stop all drops and wait 48 h for the culture result before choosing the antibiotic for the organism.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Worsening means possible infection; a week is far too long.',
                    2: 'Adding a steroid to a possibly infected ulcer is dangerous.',
                    3: 'Never stop treatment while waiting for cultures.'
                },
                explain: 'Refer if it keeps worsening. Ciprofloxacin side effect: white corneal precipitates (more with frequent dosing, especially on an epithelial defect), which can slow healing.'
            },
            {
                phase: '6. Zoster (extra time)',
                type: 'multi',
                question: '“We have time: herpes.” Which statements about HZO are correct?',
                options: [
                    'Pseudodendrites without terminal bulbs, staining poorly',
                    'A dermatomal rash (V1) that respects the vertical midline',
                    'Hutchinson’s sign (nasal tip, nasociliary nerve) predicts eye involvement',
                    'Oral antivirals within 72 h of the rash: valaciclovir 1 g tds or aciclovir 800 mg 5×/day for 7 days',
                    'Topical aciclovir alone is enough'
                ],
                answers: [0, 1, 2, 3],
                explain: 'HZO needs oral antivirals.'
            }
        ]
    },
    {
        id: 'r2026-poag-central',
        category: 'glaucoma',
        title: 'Maternal Glaucoma, IOP 24, CCT 510',
        theme: 'Right POAG, Left OHT: Staging a Central Defect',
        years: ['2026'],
        patient: '60-year-old European woman, routine eye exam (Monday 1:00).',
        stem: 'Disc photo: average-sized disc, vertical CD 0.8, lamina pores visible, slight inferior notching, marked PPA, superior and inferior RNFL wedges.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“What history questions would you ask?”',
                points: [
                    'Family history: maternal glaucoma (who, how severe)',
                    'General health and medicines (steroids, BP tablets)',
                    'Vascular: cold hands (Raynaud’s), migraine, sleep apnoea',
                    'Asthma/COPD and heart conditions (before a beta blocker)',
                    'Trauma, eye surgery, myopia'
                ],
                explain: 'The candidate wished they had asked about Raynaud’s.'
            },
            {
                phase: '2. CCT 510',
                type: 'mcq',
                question: 'IOP 24 OU, CCT 510 µm. What does this mean?',
                options: [
                    'A thin cornea: GAT under-reads, so the true IOP is likely higher, and thin CCT is a risk factor in its own right (OHTS).',
                    'A thick cornea: GAT over-reads, so the true IOP is likely nearer 20 and her risk is low enough to monitor.',
                    'An average cornea that needs no adjustment, so both the IOP and her risk can be taken at face value from today’s reading.',
                    'A thin cornea: GAT over-reads, so the true IOP is lower than 24, which makes thin CCT a protective factor.'
                ],
                answer: 0,
                why: {
                    1: '510 µm is thin, not thick.',
                    2: '510 µm is well below the average of about 540–555 µm.',
                    3: 'Thin corneas make GAT read low, and thin CCT raises risk.'
                },
                explain: 'Don’t apply a correction formula; treat CCT as a risk factor.'
            },
            {
                phase: '3. Field',
                type: 'reveal',
                text: '24-2: reliable. Right: an inferior arcuate defect including a point close to fixation; MD −2 dB. Left: clear. Angles open.'
            },
            {
                phase: '4. Stage',
                type: 'mcq',
                question: '“What stage is the right eye? Are you sure? What about the central defect?”',
                options: [
                    'Not simply early: a defect near fixation upgrades it despite MD −2 (Hodapp: a point within 5° under 15 dB = at least moderate).',
                    'Early, because MD is better than −6 dB: Hodapp stages only on MD, so where the defect sits doesn’t change the stage or the target IOP.',
                    'Advanced, because any arcuate defect that reaches the blind spot counts as advanced under Hodapp, whatever the MD or centre.',
                    'Unstageable until there are three reliable fields, so treatment waits until the stage is clear and the defect confirmed.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Hodapp stages on MD and on the points near fixation; a central defect matters most to the patient.',
                    2: 'Arcuate defects connect to the blind spot by definition; that alone doesn’t make it advanced.',
                    3: 'Repeat the field to confirm, but don’t delay treatment in a structurally damaged eye.'
                },
                explain: 'RANZCO counts involvement within the central 10° as advanced, so the target drops and referral comes sooner. The candidate cited Mills with MD −2 as “early” and was asked “are you sure?”. Always look at the central points.'
            },
            {
                phase: '5. Neuro check',
                type: 'mcq',
                question: '“How would you rule out a neurological cause?”',
                options: [
                    'Glaucoma respects the horizontal midline, neuro the vertical; check pallor vs cupping, colour vision, RAPD and the other eye.',
                    'Glaucomatous defects respect the vertical midline; neurological ones respect the horizontal midline. Recheck IOP and CCT.',
                    'Neurological defects are always central and glaucoma always peripheral, so any central point means an MRI through her GP first.',
                    'Request an MRI for every new glaucoma patient, since the disc and the field can’t reliably separate the two causes.'
                ],
                answer: 0,
                why: {
                    1: 'Reversed: the vertical midline is the neurological one.',
                    2: 'Glaucoma can be paracentral and neuro defects can be peripheral; it is the midline that separates them.',
                    3: 'MRI is for atypical features, not every glaucoma.'
                },
                explain: 'The examiner had to prompt “vertical midline”.'
            },
            {
                phase: '6. Management',
                type: 'multi',
                question: 'Management? Select all that apply.',
                options: [
                    'Latanoprost 0.005% one drop nocte (or SLT)',
                    'Warn about PGA side effects: conjunctival hyperaemia (common, usually settles), iris darkening, lash growth, periorbital fat loss and darkening',
                    'Review IOP in 4–6 weeks; repeat the field to confirm',
                    'Refer to an ophthalmologist within 4 months of starting treatment',
                    'Tell her that red eyes on a PGA mean allergy and to stop the drop'
                ],
                answers: [0, 1, 2, 3],
                explain: 'Hyperaemia is expected with PGAs and usually eases over weeks; stop only for true allergy (itch, lid swelling).',
                recall: 'The candidate forgot hyperaemia (asked “the eyes are red, is that normal?”) and remembered referral only at the end. Say referral when you start the drop.'
            }
        ]
    },
    {
        id: 'r2026-dry-eye',
        category: 'allergy',
        title: 'Dandruff on the Lashes',
        theme: 'Blepharitis and Dry Eye: Emerging Tests and Treatments',
        years: ['2026'],
        patient: 'Adult with sore, dry eyes (Monday 1:40 and 3:00, Daisy).',
        stem: 'Photo of the lids and lashes with scurf (dandruff-like debris) and lid margin changes. The examiner wanted differentials, work-up and the newer tests and treatments.',
        steps: [
            {
                phase: '1. What you see',
                type: 'multi',
                question: 'What are you thinking of?',
                options: [
                    'Anterior (staphylococcal or seborrhoeic) blepharitis',
                    'Demodex blepharitis (cylindrical collarettes)',
                    'Meibomian gland dysfunction (posterior blepharitis)',
                    'Evaporative dry eye secondary to the lid disease',
                    'Phthiriasis (lice and nits)',
                    'Acute angle closure'
                ],
                answers: [0, 1, 2, 3, 4],
                explain: 'Collarettes at the lash base suggest Demodex; nits stuck to the lashes suggest lice.'
            },
            {
                phase: '2. Work-up',
                type: 'viva',
                question: '“What is your work-up? If you’re in a full-scope practice, what else can you use?”',
                points: [
                    'Symptoms: OSDI or DEQ-5; triggers, screens, CL, medicines (antihistamines, isotretinoin), systemic disease (Sjögren’s, rosacea)',
                    'TBUT (non-invasive or fluorescein), corneal and conjunctival staining (fluorescein, lissamine green), lid margin and meibum expression',
                    'Tear volume: meniscus height, Schirmer',
                    'Full scope: tear osmolarity, meibography (gland drop-out), interferometry (lipid layer, e.g. LipiView), MMP-9 test (InflammaDry), Demodex lash epilation',
                    'TFOS DEWS II diagnosis: symptoms plus one sign (NIBUT under 10 s, osmolarity, or staining)'
                ],
                explain: 'The 1:40 room asked about the “emerging machinery” and its normal values.'
            },
            {
                phase: '3. Osmolarity',
                type: 'mcq',
                question: '“What is the tear osmolarity cut-off, and is higher better or worse?”',
                options: [
                    'Higher is worse: over 308 mOsm/L, or more than 8 mOsm/L between the eyes, suggests dry eye (DEWS II).',
                    'Lower is worse: under 280 mOsm/L means the tears are too dilute to protect the ocular surface (DEWS II).',
                    'Higher is better: over 320 mOsm/L shows a healthy, concentrated tear film that is rich in protective proteins.',
                    'Osmolarity only matters in aqueous-deficient dry eye; it stays normal in evaporative dry eye and MGD.'
                ],
                answer: 0,
                why: {
                    1: 'Dry eye raises osmolarity; low osmolarity isn’t the problem.',
                    2: 'Hyperosmolarity damages the surface and drives the inflammation cycle.',
                    3: 'Hyperosmolarity is central to both evaporative and aqueous-deficient dry eye.'
                },
                explain: 'Hyperosmolarity is the core mechanism in the DEWS II definition.'
            },
            {
                phase: '4. Treatments',
                type: 'match',
                question: 'Match each treatment to what it does (the newer ones were asked).',
                pairs: [
                    { label: 'Intense pulsed light (IPL)', answer: 'Treats MGD and lid telangiectasia; reduces inflammation and Demodex' },
                    { label: 'Thermal pulsation (LipiFlow)', answer: 'Heats and massages the meibomian glands to clear them' },
                    { label: 'Perfluorohexyloctane (NovaTears)', answer: 'Water-free drop that spreads over the tear film to slow evaporation' },
                    { label: 'Ciclosporin (Ikervis)', answer: 'Anti-inflammatory for severe dry eye with keratitis (PBS authority)' },
                    { label: 'Tea tree oil (terpinen-4-ol) lid wipes', answer: 'Kills Demodex mites' }
                ],
                distractors: ['Antibiotic that reduces lid bacteria'],
                explain: 'Other options: punctal plugs, autologous serum, oral doxycycline or azithromycin for MGD and rosacea, lid hygiene and warm compresses. Lotilaner drops for Demodex are approved overseas.'
            },
            {
                phase: '5. The study',
                type: 'mcq',
                question: '“What’s the study on dry eye?”',
                options: [
                    'TFOS DEWS II (2017) defines dry eye; the DREAM trial found omega-3 supplements no better than an olive-oil placebo.',
                    'The DREAM trial proved omega-3 supplements cure dry eye, so they are the first step of the DEWS II treatment ladder.',
                    'AREDS showed that fish oil cures evaporative dry eye and should be given to every patient over 50 who has MGD.',
                    'The HEDS trial showed oral aciclovir prevents dry eye and neurotrophic keratitis after refractive surgery.'
                ],
                answer: 0,
                why: {
                    1: 'DREAM found no benefit over placebo.',
                    2: 'AREDS studied AMD supplements, not dry eye.',
                    3: 'HEDS studied herpes simplex keratitis.'
                },
                explain: 'DEWS II (Tear Film and Ocular Surface Society, 2017) is the reference for definition, diagnosis and the stepwise treatment ladder.'
            }
        ]
    },
    {
        id: 'r2026-pdg',
        category: 'glaucoma',
        title: 'Spoke-Like Transillumination, CCT 490',
        theme: 'Pigmentary Glaucoma',
        years: ['2026'],
        patient: 'Adult, both eyes (Monday 1:40, Daisy).',
        stem: 'Photo: mid-peripheral iris transillumination defects in one eye, inferior TIDs in the other.',
        steps: [
            {
                phase: '1. Profile',
                type: 'mcq',
                question: '“If it’s PDS, what is the typical patient?”',
                options: [
                    'A young (20s–40s) myopic man, often white; IOP spikes after exercise or dilation.',
                    'An older (70s) hyperopic woman, often East Asian; IOP spikes in dim light or reading.',
                    'An older (70s) woman of Scandinavian descent; flakes at the pupil and on the lens.',
                    'A child under 10 with a family history of glaucoma; IOP spikes with steroids.'
                ],
                answer: 0,
                why: {
                    1: 'That is the angle-closure profile.',
                    2: 'That is pseudoexfoliation.',
                    3: 'That is a steroid response profile.'
                },
                explain: 'A concave mid-peripheral iris rubs on the zonules (reverse pupil block), shedding pigment.'
            },
            {
                phase: '2. Burnt-out PDS',
                type: 'mcq',
                question: '“What are the signs of burnt-out PDS, and why does it happen?”',
                options: [
                    'Pigment reversal (more pigment in the superior angle than the inferior), fading TIDs; with age the lens grows and the pupil shrinks, so rubbing stops.',
                    'Denser pigment in the inferior angle and new TIDs; with age the iris becomes more concave and rubs harder on the zonules, so more pigment is released.',
                    'A Sampaolesi line and pupillary flakes; with age the dispersed pigment converts into pseudoexfoliation material on the lens.',
                    'A new Krukenberg spindle; with age the pigment migrates onto the endothelium and stops blocking the meshwork, so IOP falls.'
                ],
                answer: 0,
                why: {
                    1: 'That describes active PDS, not burnt-out disease.',
                    2: 'PDS doesn’t convert to PXF; the Sampaolesi line is a PXF sign.',
                    3: 'Krukenberg spindles fade as PDS burns out.'
                },
                explain: 'Burnt-out PDS with old damage and normal IOP can be mistaken for NTG.'
            },
            {
                phase: '3. Work-up and CCT 490',
                type: 'multi',
                question: 'Work-up, and “CCTs are 490: what do you expect of the IOP?”',
                options: [
                    'Gonioscopy: dense, even pigment band, wide open angle, concave iris',
                    'IOP after exercise or dilation; phasing',
                    'Dilated retinal exam: higher RD risk (lattice, myopia)',
                    'CCT 490 is thin: GAT under-reads, so the true IOP is higher, and the risk is higher',
                    'CCT 490 means GAT over-reads, so the true IOP is lower'
                ],
                answers: [0, 1, 2, 3],
                explain: 'Thin corneas under-read and are a risk factor in their own right.'
            },
            {
                phase: '4. Diagnosis and treatment',
                type: 'mcq',
                question: 'Superior and inferior RNFL wedges with matching field defects. Diagnosis and management? And would you expect 30% from latanoprost?',
                options: [
                    'Pigmentary glaucoma OU: treat (PGA nocte or low-energy SLT) and refer. Latanoprost usually gives 25–30%, so 30% is the top end.',
                    'Bilateral PDS without glaucoma: monitor 6-monthly; latanoprost gives 50% or more in PDS, so a single drop is always enough.',
                    'Pigmentary glaucoma OU: timolol first, as a young man’s heart rate tolerates it best; latanoprost doesn’t work in PDS.',
                    'NTG OU: the damage isn’t pressure-related, so no treatment; latanoprost would lower IOP by only about 5% in these eyes.'
                ],
                answer: 0,
                why: {
                    1: 'RNFL wedges with matching field loss is glaucoma, and no drop gives 50%.',
                    2: 'Timolol limits exercise heart rate in young active patients; PGAs work well in PDS.',
                    3: 'PDS raises IOP; matching damage with pigment dispersion is pigmentary glaucoma.'
                },
                explain: 'Pilocarpine stops iris rubbing but causes myopic blur and carries RD risk. Laser iridotomy for PDS is no longer routine.'
            }
        ]
    },
    {
        id: 'r2026-pxg',
        category: 'glaucoma',
        title: 'Flakes at the Pupil, Disc Haemorrhage',
        theme: 'Pseudoexfoliative Glaucoma',
        years: ['2026'],
        patient: 'Older adult (Monday 2:00).',
        stem: 'Pupil photo showing white flaky material.',
        steps: [
            {
                phase: '1. Signs and demographic',
                type: 'multi',
                question: 'What signs and typical patient would you expect?',
                options: [
                    'Bull’s-eye deposits on the anterior lens capsule (dilate)',
                    'Pupil-margin transillumination and poor dilation',
                    'Patchy TM pigment and a Sampaolesi line on gonioscopy',
                    'Older (60–70+), Scandinavian or Greek heritage, female; often asymmetric',
                    'Phacodonesis and zonular weakness (cataract surgery risk)',
                    'Spoke-like mid-peripheral TIDs in a young myope'
                ],
                answers: [0, 1, 2, 3, 4],
                explain: 'Spoke-like TIDs in a young myope is PDS.'
            },
            {
                phase: '2. Findings',
                type: 'reveal',
                text: 'IOP 23 OU, CCT 510 (thin). Disc photo: an inferior disc haemorrhage with an inferior RNFL defect and a matching superior field defect. MD −2 dB.'
            },
            {
                phase: '3. Disc pallor',
                type: 'mcq',
                question: '“What if there was disc pallor? What would you think, and how would you rule it out?”',
                options: [
                    'Pallor beyond cupping suggests a non-glaucoma cause (compression, old ischaemic neuropathy): check colour, RAPD, midline; MRI if needed.',
                    'Pallor is expected in all glaucoma once the cup enlarges, so here it simply confirms PXG and no further tests are needed at all.',
                    'Pallor means the IOP has been very high for some time, so she needs immediate acetazolamide through the GP and referral today.',
                    'Pallor is a normal ageing change in PXF eyes, from the systemic vascular disease that goes with it, so it needs no further investigation.'
                ],
                answer: 0,
                why: {
                    1: 'Glaucoma cups the disc; the remaining rim keeps its colour.',
                    2: 'Pallor doesn’t mean high IOP.',
                    3: 'Pallor beyond the cup is never just ageing.'
                },
                explain: 'Glaucoma: cupping beyond pallor. Neuro: pallor beyond cupping.'
            },
            {
                phase: '4. Diagnosis and treatment',
                type: 'mcq',
                question: 'Diagnosis, treatment and review?',
                options: [
                    'Early PXG: latanoprost nocte or SLT, a lower target and closer review (PXF progresses fastest, EMGT); refer within 4 months.',
                    'PXF without glaucoma: monitor yearly, since an IOP of 23 is normal for PXF and disc haemorrhages are an ageing finding in older eyes.',
                    'Early PXG: timolol is first line because PGAs don’t work in PXF eyes; review in 6 months and refer only if it progresses.',
                    'Advanced PXG: same-day referral for trabeculectomy, since drops and SLT don’t lower the IOP enough in PXF eyes like hers.'
                ],
                answer: 0,
                why: {
                    1: 'Disc haemorrhage with matching RNFL and field loss is glaucoma.',
                    2: 'PGAs work well in PXF; 6 months is too long a first review.',
                    3: 'MD −2 is early, and drops and SLT do work in PXF.'
                },
                explain: 'PXF is one of the RANZCO exceptions optometrists may co-manage.'
            },
            {
                phase: '5. 23 → 22',
                type: 'mcq',
                question: '“The IOP went from 23 to 22 on latanoprost. What do you do? Would you ever just switch to bimatoprost?”',
                options: [
                    'Barely any response: check adherence and technique, then switch PGA (e.g. bimatoprost), add a drug or SLT; tell the ophthalmologist.',
                    'A 1 mmHg drop is the expected PGA response in PXF eyes, so continue latanoprost unchanged and review her in 6 months.',
                    'Stop the PGA and start oral acetazolamide through the GP, since PXG doesn’t respond to topical drops at all and needs systemic treatment.',
                    'Increase latanoprost to twice daily in both eyes, which roughly doubles the IOP-lowering effect without adding side effects.'
                ],
                answer: 0,
                why: {
                    1: 'About 4% is a non-response; PGAs usually give 25–30%.',
                    2: 'Acetazolamide isn’t long-term treatment, and drops do work in PXF.',
                    3: 'Twice-daily PGA lowers IOP less than once daily.'
                },
                explain: 'Within-class switching is reasonable for a true non-responder.',
                recall: 'The candidate said a 1 mmHg drop calls for switching class, and they would switch within the PGA class only if it had dropped about 15%. Both are defensible: first check adherence; a true non-responder to latanoprost usually gets a different class.'
            },
            {
                phase: '6. Follow-up facts',
                type: 'multi',
                question: 'Which are correct?',
                options: [
                    'Disc haemorrhages usually resolve in about 6–8 weeks (up to a few months)',
                    'Redness on latanoprost is conjunctival hyperaemia, a common side effect that usually settles',
                    'A disc haemorrhage is a marker of progression: repeat field and OCT within 3–4 months',
                    'A disc haemorrhage lasts for years, so it can’t be used to time progression'
                ],
                answers: [0, 1, 2],
                explain: 'Recording haemorrhages on photos helps track activity.'
            }
        ]
    },
    {
        id: 'r2026-pacg-pas',
        category: 'glaucoma',
        title: 'Peripheral Anterior Synechiae on Gonioscopy',
        theme: 'Primary Angle-Closure Glaucoma',
        years: ['2026'],
        patient: '70-year-old (Monday 3:00).',
        stem: 'Gonioscopy photo showing peripheral anterior synechiae.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: 'What could cause these PAS?',
                options: [
                    'Primary angle closure (chronic, creeping)',
                    'Previous uveitis',
                    'Neovascular glaucoma',
                    'ICE syndrome',
                    'Previous angle-closure attack',
                    'Pigment dispersion syndrome'
                ],
                answers: [0, 1, 2, 3, 4],
                explain: 'PDS gives a wide open angle with a pigment band, not synechiae.'
            },
            {
                phase: '2. Findings',
                type: 'reveal',
                text: 'IOP 28 in this eye, 20 in the other; CCT normal. PAS in 3 quadrants. The field shows a glaucomatous defect (comment on reliability first).'
            },
            {
                phase: '3. Management',
                type: 'mcq',
                question: 'What is your management, and what can the ophthalmologist do?',
                options: [
                    'Refer for LPI (and assess the fellow eye); lens extraction often beats LPI in PACG (EAGLE); trabeculectomy; drops meanwhile.',
                    'Pilocarpine 4% qid long term to pull the iris out of the angle, since the PAS will open with miosis and an LPI won’t be needed.',
                    'Monitor 6-monthly: PAS in 3 quadrants is a stable end-stage finding and needs no treatment while the field loss is still only mild.',
                    'Refer for SLT rather than LPI, since it remodels the meshwork and LiGHT showed it is first-line treatment in angle closure.'
                ],
                answer: 0,
                why: {
                    1: 'Miosis doesn’t open synechiae, and pilocarpine can worsen angle crowding.',
                    2: 'PACG with an IOP of 28 needs treatment and referral.',
                    3: 'SLT needs a visible, open meshwork; LiGHT was in open-angle glaucoma.'
                },
                explain: 'Goniosynechialysis can also strip recent PAS. EAGLE: clear lens extraction beat LPI for IOP, quality of life and cost in PAC with IOP ≥30 or PACG.'
            },
            {
                phase: '4. If they can’t go',
                type: 'mcq',
                question: '“If the patient can’t get to an ophthalmologist, what’s your management? Which drop, dose, one eye or both?”',
                options: [
                    'Latanoprost 0.005% nocte in the affected eye only (uveoscleral outflow); assess the fellow eye for LPI; keep pushing the referral.',
                    'Pilocarpine 2% qid in both eyes long term, since it opens both angles and replaces the need for an LPI in either eye.',
                    'Oral acetazolamide 250 mg qid long term, prescribed by the optometrist, since topical drops can’t lower the IOP in angle closure.',
                    'Latanoprost 0.005% nocte in both eyes, because the fellow eye’s IOP of 20 and its narrow angle mean it is glaucomatous too.'
                ],
                answer: 0,
                why: {
                    1: 'Pilocarpine doesn’t replace an LPI and isn’t a long-term fix in PACG.',
                    2: 'Optometrists can’t prescribe acetazolamide, and it isn’t a long-term drug.',
                    3: 'The fellow eye has a normal IOP; it needs angle assessment, not drops.'
                },
                explain: 'PGA side effects: hyperaemia, iris darkening, lash growth, periorbitopathy, and CMO or uveitis reactivation in at-risk eyes.'
            }
        ]
    },
    {
        id: 'r2026-ntg-asymmetric',
        category: 'glaucoma',
        title: 'CDR 0.4 and 0.8, IOP 18/17',
        theme: 'Asymmetric Normal-Tension Glaucoma',
        years: ['2026'],
        patient: '65-year-old woman with a family history of glaucoma; no medical history or medicines (Monday 12:00).',
        stem: 'IOP R 18, L 17 mmHg. CDR R 0.4, L 0.8. Field: right clear, left inferior arcuate defect.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: 'Asymmetric cupping with a matching field defect at normal IOP. What are your differentials?',
                options: [
                    'Normal-tension glaucoma',
                    'POAG with missed IOP peaks (diurnal variation, thin CCT)',
                    'Burnt-out secondary glaucoma: past steroid response, PDS, PXF, uveitis or trauma (angle recession)',
                    'Compressive optic neuropathy (pituitary, meningioma)',
                    'Previous ischaemic optic neuropathy (NAION or GCA)',
                    'Physiologically large cup in a large disc',
                    'Central serous chorioretinopathy'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                critical: true,
                why: { 6: 'CSCR is a macular condition; it doesn’t cause cupping or an arcuate defect.' },
                explain: 'A large physiological cup is symmetric and has no field defect, so it doesn’t fit a 0.4 vs 0.8 asymmetry with an arcuate. NTG is a diagnosis of exclusion.'
            },
            {
                phase: '2. Tests',
                type: 'viva',
                question: '“What other tests do you want to do?”',
                points: [
                    'CCT (a thin cornea makes GAT under-read) and IOP phasing or repeat readings at different times of day',
                    'Gonioscopy: open angle, recession, PAS, pigment, PXF material',
                    'Disc size and rim colour (pallor out of proportion to cupping suggests a neurological cause)',
                    'OCT RNFL and GCL: does the structure match the inferior arcuate (superior rim and RNFL loss)?',
                    'Repeat field to confirm; colour vision and RAPD (an asymmetric optic neuropathy should give a left RAPD)',
                    'Blood pressure, history of migraine, Raynaud’s, sleep apnoea, nocturnal hypotension, past blood loss'
                ],
                explain: 'An inferior arcuate field defect comes from superior rim and RNFL loss: say where you expect the structural change.'
            },
            {
                phase: '3. Results',
                type: 'reveal',
                text: 'CCT normal both eyes, angles open with no secondary features. Superior rim thinning and RNFL loss in the left eye matching the field. Discs a similar size, rims pink. Colour vision normal; a small left RAPD.'
            },
            {
                phase: '4. Diagnosis',
                type: 'mcq',
                question: 'What is your diagnosis?',
                options: [
                    'Left NTG (structure and function agree, IOP never over 21, other causes excluded); right eye a glaucoma suspect.',
                    'Bilateral OHT: the IOPs are in the high teens and the family history makes both eyes high risk, but there is no damage yet.',
                    'Left compressive optic neuropathy: any RAPD in glaucoma rules glaucoma out, so she needs an urgent MRI before anything else.',
                    'Bilateral NTG: a family history of glaucoma means the right eye has it too, even with a 0.4 cup and a clear field.'
                ],
                answer: 0,
                why: {
                    1: 'OHT means an IOP over 21 with no damage. Hers is normal and the left eye is damaged.',
                    2: 'Asymmetric glaucoma often gives a small RAPD in the worse eye. Pink rims and an arcuate defect point to glaucoma.',
                    3: 'Family history raises risk but doesn’t diagnose. The right disc and field are normal.'
                },
                explain: 'Pallor, defects that respect the vertical midline, loss of colour vision or VA out of keeping with the cup, or age under 50 would push you to image.'
            },
            {
                phase: '5. Management',
                type: 'mcq',
                question: '“What are your management options: drops, SLT?”',
                options: [
                    'Treat the left eye: target 30% lower (CNTGS); latanoprost 0.005% nocte or SLT first line; refer to an ophthalmologist; review 4–6 weeks.',
                    'Don’t treat: the IOP is already normal, so lowering it further can’t help. Monitor fields and OCT every 6 months and refer if it progresses.',
                    'Treat both eyes with timolol 0.5% at night, since night dosing covers the nocturnal peak in NTG; target 15% lower; review yearly.',
                    'SLT isn’t used in NTG because the IOP is too low to respond, so start drops and refer for a trabeculectomy straight away.'
                ],
                answer: 0,
                why: {
                    1: 'CNTGS: a 30% lowering cut progression from 35% to 12% even at normal IOP.',
                    2: 'Night-time timolol can worsen nocturnal hypotension and optic nerve perfusion, and the right eye isn’t glaucomatous.',
                    3: 'SLT lowers IOP less from a low baseline but is still a reasonable option in NTG; surgery isn’t first line.'
                },
                explain: 'Check for nocturnal hypotension with the GP (BP tablets taken at night). Brimonidine is a good second drug in NTG (LoGTS).'
            }
        ]
    },
    {
        id: 'r2026-marginal-bleph',
        category: 'cornea',
        title: 'A Peripheral Infiltrate at 4 o’clock, Crusty Lashes',
        theme: 'Marginal Keratitis With Blepharitis',
        years: ['2026'],
        patient: '65-year-old woman, not a contact lens wearer, mild discomfort (Monday 3:20, Daisy).',
        stem: 'Photo: conjunctival hyperaemia and a small (about 1 × 2 mm) peripheral corneal infiltrate at 4 o’clock.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“You’ve described the photo. What do you want to ask?”',
                points: [
                    'Pain (mild vs severe), photophobia, discharge, vision: severe pain and a drop in VA suggest infection',
                    'Contact lenses (she doesn’t wear them), trauma, foreign body',
                    'Lid symptoms: crusting, itchy or burning lid margins, worse in the morning; past episodes',
                    'Rosacea, seborrhoeic dermatitis, dry eye',
                    'Past HSV, cold sores, shingles',
                    'Medicines, drops already used, allergies'
                ],
                explain: 'The candidate finished describing and the examiner sat in silence for about 10 seconds: when that happens, go straight on to history.'
            },
            {
                phase: '2. More information',
                type: 'reveal',
                text: 'She has crusty lashes with collarettes and lid margin redness. VA is normal. There is a clear zone between the infiltrate and the limbus, the overlying epithelium is intact or only lightly staining, and the AC is quiet.'
            },
            {
                phase: '3. What causes it',
                type: 'mcq',
                question: '“What is it, and what causes it? Think about the location.”',
                options: [
                    'Marginal keratitis: a hypersensitivity reaction to staphylococcal antigens, at 2, 4, 8 or 10 o’clock where the lid margin rests on the cornea.',
                    'Bacterial keratitis: staphylococci from the lids invade the stroma at 4 o’clock, where the lids leave the cornea most exposed during the blink.',
                    'Mooren’s ulcer: an autoimmune peripheral melt that begins at the limbus without a clear zone and spreads circumferentially around the cornea.',
                    'Phlyctenulosis: a nodule at the limbus from a cell-mediated reaction to TB protein, which always starts at the 6 o’clock position.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Marginal infiltrates are sterile immune deposits, not infection. A clear zone, an intact epithelium and mild pain don’t fit MK.',
                    2: 'Mooren’s is very painful, has no clear zone and is an ulcerating melt.',
                    3: 'Phlyctens are raised nodules that can cross the limbus, usually in children and young adults, and are now mostly staphylococcal too.'
                },
                explain: 'The examiner wanted the location: the infiltrates sit where the lid margin crosses the limbus, which is where the staphylococcal toxins pool against the cornea.',
                recall: 'The candidate explained the exotoxin reaction but missed what “think about the location” meant: say 2, 4, 8 and 10 o’clock and why.'
            },
            {
                phase: '4. Ruling out infection',
                type: 'multi',
                question: '“What do you want to rule out, and how?” Which features favour infectious keratitis over marginal keratitis?',
                options: [
                    'Severe pain and photophobia, a drop in VA',
                    'An epithelial defect as large as the infiltrate',
                    'No clear zone; a central or paracentral position',
                    'AC reaction, purulent discharge',
                    'Contact lens wear',
                    'Several small infiltrates near the limbus with a clear zone'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Small limbal infiltrates with a clear zone are the marginal keratitis picture.' },
                explain: 'Marginal infiltrates are peripheral, often multiple, with a clear zone, little staining and mild symptoms. Also rule out HSV (dendrites, reduced sensation) before giving a steroid.'
            },
            {
                phase: '5. Management',
                type: 'mcq',
                question: '“What is your management plan?”',
                options: [
                    'Steroid (FML 0.1% or pred acetate 1% qid) with chloramphenicol cover; lid hygiene and warm compresses; review in 1–3 days.',
                    'Ciprofloxacin 0.3% hourly day and night as for MK; no steroid until a culture result is back; review in 24 hours and refer if it isn’t better.',
                    'Lid scrubs only: marginal keratitis is self-limiting, so drops add risk without benefit; review in 4 weeks to see whether it has settled.',
                    'Oral aciclovir 400 mg five times daily: a peripheral infiltrate in a 65-year-old is herpetic until proven otherwise; review in a week.'
                ],
                answer: 0,
                why: {
                    1: 'Hourly fluoroquinolone is for presumed MK. Marginal keratitis is immune-mediated and settles with a steroid.',
                    2: 'Lid hygiene alone is slow; a short steroid course settles the infiltrate and the symptoms.',
                    3: 'Nothing here suggests HSV (no dendrite, intact epithelium, clear zone).'
                },
                explain: 'Taper the steroid over 1–2 weeks. Treat the cause (the blepharitis) or it recurs.',
                recall: 'The candidate gave Pred Forte qid with next-day review, then lid scrubs. The examiner pushed: “What is causing the blepharitis?” Bacteria, so add an antibiotic.'
            },
            {
                phase: '6. Chloramphenicol',
                type: 'mcq',
                question: '“Chloramphenicol comes in two forms. Which are you giving, why, at what concentration and how often?”',
                options: [
                    '0.5% drops qid in the day (no blur); 1% ointment rubbed into the lid margins at night, or tds–qid if used alone.',
                    '1% drops qid and 0.5% ointment at night: the drops are stronger because they wash out faster, so the ointment can be weaker.',
                    '0.5% drops hourly for 48 hours, then qid: blepharitis needs a loading dose like microbial keratitis to clear the lid bacteria.',
                    '1% ointment once a week for a month: the ointment stays on the lid margin long enough that weekly dosing gives continuous cover.'
                ],
                answer: 0,
                why: {
                    1: 'The concentrations are the other way round: drops 0.5%, ointment 1%.',
                    2: 'Blepharitis doesn’t need loading doses; that regimen is for MK.',
                    3: 'Weekly dosing gives no meaningful cover.'
                },
                explain: 'Ointment suits blepharitis because it can be massaged into the lid margin; it blurs, so use it at night if she needs clear vision in the day.'
            },
            {
                phase: '7. Newer treatments',
                type: 'match',
                question: '“She also has SPK. What are the new or emerging treatments?” Match each to what it does.',
                pairs: [
                    { label: 'Intense pulsed light (IPL)', answer: 'Treats MGD and lid telangiectasia; reduces inflammation and Demodex' },
                    { label: 'Low-level light therapy (LLLT)', answer: 'Red light mask that warms the lids and reduces inflammation' },
                    { label: 'Microblepharoexfoliation (BlephEx)', answer: 'Rotating sponge that debrides biofilm and debris from the lid margin' },
                    { label: 'Perfluorohexyloctane (NovaTears)', answer: 'Water-free drop that spreads over the tear film to slow evaporation' },
                    { label: 'Punctal plugs', answer: 'Keeps tears on the eye in aqueous deficiency' }
                ],
                distractors: ['Laser that makes a hole in the iris'],
                explain: 'Also: thermal pulsation (LipiFlow), ciclosporin (Ikervis), tea tree oil wipes for Demodex, oral doxycycline or azithromycin for MGD and rosacea.',
                recall: 'The candidate gave LLLT, remembered IPL only on the way home (and nearly said LPI), and named Rohto as a new drop. Name IPL first, and give NovaTears or ciclosporin for drops. They also forgot punctal occlusion.'
            }
        ]
    },
    {
        id: 'r2026-ntg-neuro-vf',
        category: 'glaucoma',
        title: 'Routine Check, Normal IOP, a Wedge Defect',
        theme: 'NTG: Ruling Out Neuro, Reading the Field, Timolol',
        years: ['2026'],
        patient: '60-year-old woman, routine check; IOP and CCT normal (Monday 3:20, Sophia).',
        stem: 'Fundus photo of the disc. The examiner asked for a description, then went on to neuro causes, the field printout and a non-PGA treatment.',
        steps: [
            {
                phase: '1. The disc',
                type: 'viva',
                question: '“Describe the disc.”',
                points: [
                    'Size (small, medium, large) and shape',
                    'CDR (here about 0.8), thin rims, ISNT rule',
                    'Rim colour: pink or pale',
                    'Laminar dots visible, margins distinct',
                    'Inferior RNFL wedge defect; disc haemorrhage (none here), peripapillary atrophy, vessels (bayoneting, nasal shift)'
                ],
                explain: 'Mention colour: the examiner picked up on it straight away.'
            },
            {
                phase: '2. A pale rim',
                type: 'mcq',
                question: '“You mentioned colour. What do you suspect if the rim is pale?”',
                options: [
                    'Pallor beyond the cupping suggests a non-glaucomatous optic neuropathy: optic neuritis, ischaemic (NAION, GCA) or compressive.',
                    'Pallor is the usual colour of a glaucomatous rim, so it confirms the glaucoma and no other work-up is needed before starting drops.',
                    'A pale rim means the IOP must have been high at some point, so it confirms POAG with missed peaks rather than NTG; start phasing.',
                    'Pallor is a normal ageing change after 60 and doesn’t affect the diagnosis or the plan, so record it and review in a year as usual.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'In glaucoma the remaining rim stays pink; pallor beyond the cup is the warning sign.',
                    2: 'Pallor doesn’t tell you about past IOP, and it points away from glaucoma.',
                    3: 'Rim pallor isn’t a normal ageing change.'
                },
                explain: 'Other red flags for a neuro cause: age under 50, VA or colour vision loss out of keeping with the cup, a field that respects the vertical midline, a fast course.'
            },
            {
                phase: '3. Neuro work-up',
                type: 'match',
                question: '“What work-up would you do to rule those out? What are those?” Match each sign to what it means.',
                pairs: [
                    { label: 'Uhthoff’s phenomenon', answer: 'Vision blurs when body temperature rises (exercise, a hot shower), from slowed conduction in a demyelinated nerve' },
                    { label: 'Pulfrich phenomenon', answer: 'A pendulum swinging in one plane seems to move in an ellipse, because one optic nerve conducts more slowly' },
                    { label: 'RAPD', answer: 'Asymmetric optic nerve input: the pupils dilate when the light swings to the affected eye' },
                    { label: 'Red desaturation', answer: 'A red target looks washed out to the affected eye; an early sign of optic neuropathy' }
                ],
                distractors: ['The blind spot moves with gaze direction'],
                explain: 'Both Uhthoff’s and Pulfrich point to demyelination: multiple sclerosis. Also check VA, colour vision, fields and ask about pain on eye movement.',
                recall: 'The candidate described Uhthoff’s as muscle weakness and fatigue. For the eye, say vision worsens with heat; the examiner only let them explain Uhthoff’s.'
            },
            {
                phase: '4. A neuro field',
                type: 'mcq',
                question: '“What field would you expect if it is neuro?”',
                options: [
                    'Defects that respect the vertical midline (chiasm and beyond), or central scotomas in optic neuritis; glaucoma respects the horizontal.',
                    'Defects that respect the horizontal midline, such as a nasal step, since every optic neuropathy follows the arcuate RNFL bundles exactly.',
                    'A generalised depression with no localised defect, since neurological disease affects every fibre in the optic nerve equally.',
                    'An enlarged blind spot only: any neurological cause of a pale disc shows up as blind-spot enlargement on a 24-2 field and nothing else.'
                ],
                answer: 0,
                why: {
                    1: 'A nasal step is the classic glaucomatous defect; respecting the horizontal is glaucoma or a vascular (altitudinal) cause.',
                    2: 'Neuro defects are usually localised and patterned, not a uniform depression.',
                    3: 'An enlarged blind spot is seen in disc swelling, not as the only sign of optic neuropathy.'
                },
                explain: 'NAION often gives an altitudinal defect, which respects the horizontal: so a horizontal step doesn’t rule out ischaemia.'
            },
            {
                phase: '5. The printout',
                type: 'reveal',
                text: 'HVF 24-2: reliable indices, a superior nasal step, GHT outside normal limits, MD −0.77 dB. The threshold value at the blind-spot point reads 11 dB. Total and pattern deviation maps look the same.'
            },
            {
                phase: '6. Reading the field',
                type: 'multi',
                question: 'The examiner pointed at parts of the printout. Which statements are correct?',
                options: [
                    'The trace along the bottom is the gaze tracker: upward spikes are eye movements or loss of fixation, downward spikes are blinks',
                    'GHT compares mirror-image sectors of the superior and inferior hemifields; a superior nasal step makes it “outside normal limits”',
                    'A value of 11 dB at the blind-spot point means a stimulus was seen there: check fixation (gaze tracker, fixation losses), or the point sits at the blind spot’s edge',
                    'Cataract causes a generalised depression: total deviation shows it, pattern deviation removes it',
                    'If total and pattern deviation look the same, there is little generalised depression, so cataract isn’t explaining the defect',
                    'Pattern deviation hides a localised defect caused by cataract, so a nasal step with a cataract can be ignored'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Pattern deviation removes generalised depression, not localised defects; a nasal step stays visible and matters.' },
                explain: 'The blind spot should read <0 dB. A seen stimulus there is the old Heijl-Krakau fixation check; light scatter from a cataract can also let a bright target be seen at the edge.',
                recall: 'The candidate wasn’t sure why the blind spot read 11 and suggested poor fixation or cataract scatter. Lead with fixation and point to the gaze tracker.'
            },
            {
                phase: '7. Diagnosis and grade',
                type: 'mcq',
                question: '“What is your diagnosis, and how would you grade it?”',
                options: [
                    'NTG (normal IOP and CCT, structure matches function, neuro causes excluded): early, as MD is better than −6 dB and fixation is spared.',
                    'OHT: the IOP is normal, but the field has a defect, so it is high-risk OHT and the field should be repeated yearly before any diagnosis.',
                    'NTG, advanced: any nasal step makes it advanced under Hodapp, whatever the MD, so she needs urgent referral and surgery.',
                    'Not glaucoma: with an MD of −0.77 dB the field counts as normal, so the nasal step and the GHT result can be ignored as noise.'
                ],
                answer: 0,
                why: {
                    1: 'OHT needs a raised IOP and no damage; she has normal IOP and damage.',
                    2: 'Hodapp staging uses MD, the number of depressed points and points near fixation; a nasal step with MD −0.77 is early.',
                    3: 'MD can stay near zero with a localised defect. PSD and GHT catch it; with a matching RNFL wedge it is real.'
                },
                explain: 'Confirm with a repeat field: one abnormal field isn’t enough.'
            },
            {
                phase: '8. No PGA',
                type: 'mcq',
                question: '“She is worried about cosmetic side effects and doesn’t want surgery or laser. What topical treatment can you give, and how?”',
                options: [
                    'Timolol 0.5% once in the morning (or gel-forming 0.5% once daily) if there are no contraindications; can go to bd; avoid an evening dose in NTG.',
                    'Timolol 0.5% at night only, because NTG is driven by the nocturnal IOP peak and timolol works best during sleep when aqueous flow is high.',
                    'Brimonidine 0.2% once a day at night, since it is the only drop with no cosmetic or systemic side effects and is first line in Australia.',
                    'Bimatoprost 0.01% at night, since the lower concentration removes all the cosmetic side effects of the prostaglandin analogues.'
                ],
                answer: 0,
                why: {
                    1: 'Aqueous production falls at night, so night timolol does little and can worsen nocturnal hypotension and perfusion.',
                    2: 'Brimonidine is dosed bd–tds, causes allergy in many patients and isn’t first line.',
                    3: 'Bimatoprost 0.01% still darkens the iris and periorbital skin and grows lashes.'
                },
                explain: 'SLT is the other answer to “cosmetic worries”, though the effect is smaller at a low baseline IOP. The examiner meant “skip the PGA”, not “skip all drops”.',
                recall: 'The candidate said 0.5% once in the morning, then a second drop around lunch if needed. Standard bd dosing is morning and evening; in NTG many keep to a morning dose.'
            },
            {
                phase: '9. Timolol contraindications',
                type: 'multi',
                question: '“What are the contraindications of timolol?”',
                options: [
                    'Asthma and COPD',
                    'Bradycardia, second- or third-degree heart block',
                    'Uncontrolled heart failure',
                    'Caution: oral beta-blockers, diabetes (masks hypoglycaemia), myasthenia gravis, depression',
                    'Sulfonamide allergy'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Sulfonamide allergy is a caution for CAIs, not beta-blockers.' },
                explain: 'Sulfonamide allergy is a CAI caution. Punctal occlusion for 2 minutes cuts systemic absorption.'
            },
            {
                phase: '10. Review and next steps',
                type: 'mcq',
                question: '“When do you review her, and if timolol isn’t enough, what do you add?”',
                options: [
                    'Review in 4–6 weeks (IOP, side effects, adherence), repeat the field to build a baseline, refer within 4 months; add brimonidine or a CAI.',
                    'Review in 12 months, since NTG progresses slowly; if timolol isn’t enough add a second beta-blocker such as betaxolol for a stronger effect.',
                    'Review in 1 week to check for systemic effects, then yearly; if timolol fails switch her to oral acetazolamide through her GP long term.',
                    'No review needed once she is on drops; the ophthalmologist takes over, so add whatever they suggest when the referral letter comes back.'
                ],
                answer: 0,
                why: {
                    1: 'A year is too long after starting a drop, and two beta-blockers don’t add.',
                    2: 'Acetazolamide isn’t long-term glaucoma treatment.',
                    3: 'Starting a drop means you check its effect and side effects yourself.'
                },
                explain: 'Brimonidine has the LoGTS evidence in NTG. The examiner didn’t ask for a brand name, studies or the case report in this sitting.'
            }
        ]
    },
    // ---- Tuesday 24 November. Morning: Nicole Carnt and Angelica. Afternoon: Elizabeth and Lily.
    {
        id: 'r2026-tue-marginal-itchy',
        category: 'cornea',
        title: 'Infiltrate Still There After a Week, Lids Still Itchy',
        theme: 'Marginal Keratitis: Staphylococcal and Demodex Blepharitis',
        years: ['2026'],
        patient: 'Adult with a peripheral corneal infiltrate (Tuesday 9:00, 10:20 and 12:00, Nicole Carnt).',
        stem: 'Photo: a peripheral corneal infiltrate with conjunctival injection next to it. The examiner asks for differentials before showing the lids.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: 'From the photo of a peripheral infiltrate alone, which differentials should you give?',
                options: [
                    'Marginal (staphylococcal hypersensitivity) keratitis',
                    'Microbial keratitis',
                    'HSV stromal keratitis',
                    'CLPU, if a contact lens wearer',
                    'Phlyctenulosis',
                    'Band keratopathy'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Band keratopathy is a calcium plaque across the interpalpebral cornea, not a focal peripheral infiltrate.' },
                explain: 'The examiner then showed the lids: collarettes and flaky debris, which make marginal keratitis the working diagnosis.'
            },
            {
                phase: '2. The lids',
                type: 'reveal',
                text: 'Lid photo: lash-base crusting, collarettes and flakes; cylindrical sleeves on some lashes. No papillae on eversion. The infiltrate has a clear zone, the epithelium over it stains lightly, the AC is quiet and VA is 6/6.'
            },
            {
                phase: '3. First management',
                type: 'mcq',
                question: '“How would you manage it?” (not a contact lens wearer)',
                options: [
                    'Lid hygiene and warm compresses bd, chloramphenicol 0.5% qid for about a week, and FML 0.1% qid once infection is ruled out; review in 2–7 days.',
                    'Ciprofloxacin 0.3% every 15 minutes for 6 hours then hourly, no steroid, and review the next day, since any staining infiltrate is microbial until it is cultured.',
                    'FML 0.1% qid alone with no antibiotic and no lid treatment, since the infiltrate is sterile and the lids play no part in it; review in four weeks.',
                    'Oral doxycycline 100 mg daily for three months as the only treatment, since topical drops can’t reach the lid margin where the bacteria live.'
                ],
                answer: 0,
                why: {
                    1: 'That is the regimen for presumed microbial keratitis. A small peripheral infiltrate with a clear zone, quiet AC and mild symptoms is marginal keratitis.',
                    2: 'Without treating the lids it comes back, and with light staining an antibiotic covers the epithelium while the steroid works.',
                    3: 'Oral doxycycline is for recurrent cases or MGD and rosacea; it isn’t the first step and doesn’t treat the infiltrate quickly.'
                },
                explain: 'Treat the infiltrate (steroid) and its cause (the lids). The candidate gave Blephadex and warm compresses bd, chlorsig qid for a week, then FML 0.1% qid once infection was excluded, with a taper; Nicole was happy.'
            },
            {
                phase: '4. Contact lens wearer?',
                type: 'mcq',
                question: '“What changes if the patient wears contact lenses?”',
                options: [
                    'Lenses out; think CLPU and MK first; a fluoroquinolone (cipro or ofloxacin) for Pseudomonas cover; no steroid until infection is excluded.',
                    'Nothing changes: chloramphenicol covers Pseudomonas well, so the same drops can be used and lenses worn if cleaned nightly.',
                    'Steroid first and antibiotic later: lens wearers get sterile infiltrates, so treating it as marginal keratitis is quickest.',
                    'Switch to daily disposables the same day and keep wearing them: the infiltrate is a solution reaction that settles once the case is changed.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Chloramphenicol has poor Pseudomonas cover, and lenses must come out while the cornea is involved.',
                    2: 'In a lens wearer, a peripheral infiltrate is CLPU or early MK until shown otherwise; a steroid first is dangerous.',
                    3: 'Lenses stay out until the cornea has healed; continued wear risks MK.'
                },
                explain: 'Contact lens wear raises the stakes: Pseudomonas until proven otherwise.'
            },
            {
                phase: '5. A week later',
                type: 'reveal',
                text: 'A week later the epithelium has healed but the infiltrate is still there and the eye is still itchy. No papillae. The lashes show cylindrical dandruff.'
            },
            {
                phase: '6. What now',
                type: 'multi',
                question: '“Still itchy, infiltrate still there. What do you do?”',
                options: [
                    'Treat Demodex: tea tree oil (terpinen-4-ol) lid wipes or foam, with lid hygiene and warm compresses, for at least 6 weeks',
                    'Chloramphenicol 1% ointment rubbed into the lid margins at night for 2–4 weeks to reduce the staphylococcal load',
                    'Treat the persisting infiltrate as sterile: FML 0.1% qid with a taper, once the epithelium is intact',
                    'In-office lid debridement (BlephEx, or Zest)',
                    'Start an antihistamine and mast cell stabiliser, since itch always means allergy'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Itch at the lid margin with cylindrical dandruff and no papillae is Demodex, not allergic conjunctivitis.' },
                explain: 'Cylindrical dandruff (sleeves at the lash base) is pathognomonic of Demodex. The 12:00 candidate got there once the lid photo was shown.',
                recall: 'The candidate felt they answered out of order because the examiners kept adding information. That is normal: answer what is asked, then add what the new information changes.'
            },
            {
                phase: '7. Chloramphenicol',
                type: 'mcq',
                question: '“How does chloramphenicol work?”',
                options: [
                    'Bacteriostatic: binds the 50S ribosomal subunit and blocks peptidyl transferase. Broad spectrum, weak against Pseudomonas.',
                    'Bactericidal: inhibits DNA gyrase and topoisomerase IV, so bacteria can’t replicate their DNA. Broad spectrum, strong on Pseudomonas.',
                    'Bactericidal: binds penicillin-binding proteins and blocks cell wall cross-linking. Mainly Gram-positive, weak against Pseudomonas.',
                    'Bacteriostatic: binds the 30S subunit and stops tRNA attaching to the ribosome. Gram-positive only, with no Gram-negative activity.'
                ],
                answer: 0,
                why: {
                    1: 'That is the fluoroquinolones (ciprofloxacin, ofloxacin).',
                    2: 'That is the beta-lactams (penicillins, cephalosporins such as cefazolin).',
                    3: 'The 30S subunit is where tetracyclines and aminoglycosides act. Chloramphenicol is 50S and has Gram-negative activity.'
                },
                explain: 'Chloramphenicol: 0.5% drops, 1% ointment. Its 50S target is the same as the macrolides (azithromycin).',
                recall: 'The 12:00 candidate blanked here. Another candidate on Thursday said “30S”: that is wrong for chloramphenicol.'
            },
            {
                phase: '8. Taper and recurrence',
                type: 'viva',
                question: '“How do you taper the steroid, and how do you stop it coming back?”',
                points: [
                    'Review at 1–2 weeks: IOP, the infiltrate and the epithelium',
                    'Taper as it resolves (e.g. FML qid → tds → bd → daily over 1–2 weeks); don’t stop suddenly',
                    'Long-term daily lid hygiene and warm compresses; treat Demodex for at least 6 weeks (the mite life cycle)',
                    'Recurrent cases: oral doxycycline (or azithromycin) for its anti-inflammatory effect on the lids, via the GP if needed',
                    'Treat associated rosacea, seborrhoeic dermatitis and dry eye'
                ],
                explain: 'The 10:20 room asked: when do you start the steroid, when do you review, how do you taper, and how do you prevent future episodes.'
            }
        ]
    },
    {
        id: 'r2026-tue-ntg-advanced',
        category: 'glaucoma',
        title: 'IOP 14, CCT 500, a Field That Doesn’t Look Like Glaucoma',
        theme: 'Advanced NTG: Grading, Mimics and Referral',
        years: ['2026'],
        patient: 'Adult, IOP 14 mmHg in both eyes, uses an asthma puffer; no family history, no vascular history (Tuesday 9:00, 9:20 and 9:40, Angelica).',
        stem: 'Disc photos (one with red-free) and 24-2 fields for both eyes. The right field is dense and reaches fixation; the left shows a nasal step just outside the central points.',
        steps: [
            {
                phase: '1. Read the field',
                type: 'viva',
                question: '“Describe the fields and grade them.”',
                points: [
                    'Reliability first: fixation losses, false positives and negatives, the gaze tracker',
                    'GHT outside normal limits; MD and PSD with their p-values',
                    'Shape: arcuate or nasal step, respecting the horizontal midline (glaucoma) vs the vertical midline (neuro)',
                    'Does it reach the central 10°? Look at the four points around fixation',
                    'Match it to the disc: the rim notch should sit opposite the field defect (structure–function)',
                    'On red-free: look for RNFL wedge defects and disc haemorrhages'
                ],
                explain: 'Angelica probed red-free photography and what you look for there: RNFL defects show up as dark wedges against bright striated nerve fibres.'
            },
            {
                phase: '2. Grading',
                type: 'mcq',
                question: 'The right eye MD is −5.8 dB, but the defect involves points within 10° of fixation. What stage is it?',
                options: [
                    'Advanced: by the RANZCO/NHMRC criteria any loss within 10° of fixation counts as advanced, even when the MD alone would say early.',
                    'Early: by Mills the MD is better than −6 dB, and MD is the only number that decides the stage, wherever the defect lies.',
                    'Moderate: the MD is close to −6 dB, and a central defect moves the stage up by exactly one level from wherever the MD puts it.',
                    'It can’t be graded until a 10-2 is done; a 24-2 has too few central points to stage glaucoma in either eye.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Mills also uses the central points: a point under 15 dB within 5°, or any 0 dB point centrally, moves the stage up. Location matters.',
                    2: 'There isn’t a one-step rule; central involvement makes it advanced under the RANZCO scheme.',
                    3: 'A 10-2 helps describe the central loss, but you can and should stage from the 24-2 now.'
                },
                explain: 'Thursday’s candidates were also asked: “Is misdiagnosing advanced glaucoma as moderate a red flag?” The risk is under-referral: advanced glaucoma belongs with an ophthalmologist, not in collaborative care.',
                recall: 'Several candidates staged by MD alone and were pushed on the central points: say Mills and RANZCO, and check the centre.'
            },
            {
                phase: '3. Is it typical?',
                type: 'multi',
                question: 'The right field looks almost like a quadrantanopia, with two defects that don’t respect the vertical midline, and there is an odd superotemporal disc lesion. “Is this typical for glaucoma?” What should make you think of something else?',
                options: [
                    'A defect respecting the vertical midline (chiasmal or retrochiasmal)',
                    'An altitudinal defect with a pale, not cupped, disc (NAION, AION)',
                    'Pallor greater than cupping, or a disc that doesn’t match the field',
                    'Loss of colour vision or an RAPD out of proportion to the field',
                    'A homonymous defect with the other eye clear',
                    'A defect respecting the horizontal midline with matching rim loss'
                ],
                answers: [0, 1, 2, 3],
                why: {
                    4: 'Homonymous defects are by definition in both eyes; a quadrantanopia in one eye with the other clear isn’t retrochiasmal (“pie on the floor” needs both eyes).',
                    5: 'That is the typical glaucoma picture.'
                },
                explain: '“Does a quadrantanopia respect the midline? Would it be pie on the floor if the other eye is clear?” No: a retrochiasmal lesion affects both eyes.'
            },
            {
                phase: '4. History',
                type: 'multi',
                question: '“What medicines would you ask about?”',
                options: [
                    'Inhalers and heart medicines (asthma, COPD, bradycardia, heart block) before a beta blocker',
                    'Antihypertensives and when they are taken (nocturnal hypotension)',
                    'Steroids by any route (raised IOP history)',
                    'Hydroxychloroquine (central field loss)',
                    'Ethambutol and amiodarone (optic neuropathy)',
                    'Antihistamines, which raise IOP in open angles'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Antihistamines with anticholinergic effects matter for narrow angles, not open-angle IOP.' },
                explain: 'This patient uses an asthma puffer: timolol is contraindicated. The candidate gave contraindications but didn’t link the puffer to beta blockers until probed.'
            },
            {
                phase: '5. CCT 500',
                type: 'mcq',
                question: '“CCT is 500 in both eyes. What does that mean?”',
                options: [
                    'GAT probably underestimates the IOP, and a thin cornea is itself an independent risk factor for progression (OHTS).',
                    'GAT overestimates the IOP, so the true pressure is closer to 10 and the risk of progression is lower than it looks.',
                    'CCT 500 is average, so the IOP of 14 is exactly right and corneal thickness plays no further part in the decision.',
                    'Thin corneas only matter in ocular hypertension; once glaucoma is diagnosed the CCT no longer affects risk or targets.'
                ],
                answer: 0,
                why: {
                    1: 'A thin cornea gives a falsely low GAT reading, not a high one.',
                    2: 'Average CCT is about 540–555 µm; 500 is thin.',
                    3: 'Thin CCT was also a risk factor for progression in EMGT, not only for conversion in OHTS.'
                },
                explain: 'OHTS: each 40 µm thinner cornea raised the risk of conversion by about 70%.'
            },
            {
                phase: '6. Management and referral',
                type: 'mcq',
                question: '“So this is advanced NTG. What do you do?”',
                options: [
                    'Latanoprost 0.005% nocte both eyes, aiming for at least 30% lower (CNTGS); refer within weeks: advanced glaucoma isn’t for collaborative care.',
                    'Timolol 0.5% bd since it is the cheapest drop, and refer within the usual 4 months under the OBA guideline, as for any new glaucoma.',
                    'Don’t treat: an IOP of 14 is already normal, so lowering it further can’t help; refer for an MRI only, since the cause must be neurological.',
                    'Repeat the field in 6 months before doing anything, since a single field can’t establish progression in NTG and treatment can wait.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Timolol is contraindicated with asthma, and the 4-month window is too long for advanced, centre-involving disease.',
                    2: 'CNTGS showed lowering IOP 30% slows NTG progression; investigate neuro causes as well, not instead.',
                    3: 'Repeat the field to confirm, but with advanced central loss you start treatment now.'
                },
                explain: 'The candidates said 1–2 months or “earlier than 4 months”: for advanced disease, refer as soon as practical. RANZCO collaborative care excludes advanced glaucoma.'
            },
            {
                phase: '7. Progressing at target',
                type: 'viva',
                question: '“A year later the IOP is 10, on target, but it has progressed. What do you do?”',
                points: [
                    'Check adherence and drop technique; ask whether the visits are at the same time of day',
                    'Repeat the field and OCT to confirm progression (and a 10-2 for the central loss)',
                    'Re-examine for something else: neuro work-up (pupils, colour vision, MRI if the pattern or pallor doesn’t fit)',
                    'Vascular factors: nocturnal hypotension, antihypertensive timing, sleep apnoea',
                    'Ophthalmologist: lower target, trabeculectomy (CNTGS reached 30% often with surgery)'
                ],
                explain: 'Thursday’s 9:20 candidate felt the posterior case had no clear question at the IOP 10 review. Say what you would do on the day: IOP and its percentage drop, field and OCT, adherence, and confirm the referral.'
            },
            {
                phase: '8. SLT in this patient',
                type: 'mcq',
                question: '“Can you do SLT? What about this patient would make SLT difficult?”',
                options: [
                    'SLT can be used in NTG, but the lower the starting IOP the smaller the drop, so it is less likely to reach a 30% target here.',
                    'SLT is contraindicated in NTG because the laser energy damages an optic nerve that is already vulnerable at normal pressures.',
                    'SLT can’t be done after a PGA has been started, since prostaglandins block the laser’s effect on the trabecular meshwork.',
                    'SLT works best at low IOP, so this patient is the ideal candidate and drops can be stopped the day of the laser.'
                ],
                answer: 0,
                why: {
                    1: 'SLT doesn’t damage the optic nerve; it is used in NTG, just with less effect.',
                    2: 'SLT works with PGAs on board; the LiGHT trial used it first line, but it is often added later.',
                    3: 'The effect is proportional to the starting IOP; a low IOP gives a smaller drop.'
                },
                explain: 'LiGHT: SLT first line kept 74% of eyes drop-free at 3 years in OHT and POAG.',
                recall: 'The 9:40 candidate ran out of time here. The answer the examiner wanted: the pressure is already low.'
            }
        ]
    },
    {
        id: 'r2026-tue-hsv-stromal',
        category: 'cornea',
        title: 'Terminal Bulbs, Then Stromal Involvement',
        theme: 'HSV Keratitis: Epithelial to Stromal',
        years: ['2026'],
        patient: 'Adult with a sore red eye (Tuesday 9:20, Nicole Carnt).',
        stem: 'Photo: a branching corneal lesion. At first you can’t tell whether there are terminal bulbs.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: '“What are your differentials for a dendritiform lesion?”',
                options: [
                    'HSV epithelial keratitis (true dendrite)',
                    'HZO pseudodendrite',
                    'Acanthamoeba keratitis (early epithelial pseudodendrites)',
                    'Healing epithelial defect or abrasion',
                    'Contact lens or toxic (drop-induced) epitheliopathy',
                    'Band keratopathy'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Band keratopathy is a calcium plaque, not a branching epithelial lesion.' },
                explain: 'Then ask: contact lenses, water exposure, previous episodes, cold sores, trauma, steroid drops.'
            },
            {
                phase: '2. Skin signs',
                type: 'mcq',
                question: 'The examiner confirms there are terminal bulbs. “What else would you see on the person?”',
                options: [
                    'Cold sores (herpes labialis) or lid vesicles; unlike HZO, no dermatomal rash and no Hutchinson’s sign.',
                    'A V1 dermatomal rash that stops at the midline, with vesicles on the tip of the nose (Hutchinson’s sign).',
                    'Rosacea: facial telangiectasia, papules and rhinophyma, with lid margin disease feeding the dendrite.',
                    'Nothing: HSV keratitis never has any skin signs at all, so the face and lids needn’t be examined in HSV.'
                ],
                answer: 0,
                why: {
                    1: 'That is HZO.',
                    2: 'Rosacea causes marginal infiltrates and vascularisation, not dendrites with terminal bulbs.',
                    3: 'Primary HSV often has lid vesicles, and many patients have cold sores.'
                },
                explain: 'Nicole was happy with cold sores vs Hutchinson’s sign and a rash respecting the midline.'
            },
            {
                phase: '3. At the slit lamp',
                type: 'mcq',
                question: '“What else would you check at the slit lamp? Would you always get cells? What are cells?”',
                options: [
                    'Depth, corneal sensation and the AC. Cells are white blood cells from a broken blood–aqueous barrier; common, but not always present.',
                    'Only the epithelium: HSV never involves deeper layers, so the AC and stroma needn’t be checked in a first episode of dendritic disease.',
                    'Cells are pigment granules released from the iris by the virus; they are present in every case of HSV keratitis and confirm the diagnosis.',
                    'Cells are red blood cells from a leaking iris vessel; they mean a hyphaema is coming and the patient needs urgent ophthalmology review.'
                ],
                answer: 0,
                why: {
                    1: 'HSV can involve the stroma, endothelium and uvea; check them all.',
                    2: 'Pigment can be seen in the AC, but “cells” in uveitis grading means leucocytes.',
                    3: 'Those are red cells; inflammatory AC cells are white cells.'
                },
                explain: 'The candidate described a broken blood–aqueous barrier but didn’t say white blood cells: name them.'
            },
            {
                phase: '4. Stromal without ulceration',
                type: 'mcq',
                question: '“Say there is stromal involvement (immune stromal keratitis, intact epithelium). How would you treat?”',
                options: [
                    'Topical steroid (e.g. pred acetate 1% qid, slow taper) with oral antiviral cover: aciclovir 400 mg bd or valaciclovir 500 mg daily.',
                    'Aciclovir 3% ointment five times daily alone for 14 days; steroids are contraindicated in every form of HSV keratitis without exception.',
                    'Oral valaciclovir 1 g tds alone with no steroid, since non-necrotising stromal keratitis is active viral replication in the stroma.',
                    'Bandage contact lens and lubricants only: stromal disease is a scar, so it won’t respond to any drug, steroid or antiviral.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Immune stromal keratitis needs a steroid (HEDS SKS); the antiviral is cover against epithelial reactivation.',
                    2: 'Non-necrotising stromal keratitis is immune-mediated, so an antiviral alone won’t settle it.',
                    3: 'Active stromal inflammation responds to steroid; scarring is what you are trying to prevent.'
                },
                explain: '“Why are you giving an antiviral if there’s no ulcer?” To cover the steroid: it could reactivate epithelial disease.'
            },
            {
                phase: '5. Stromal with epithelial',
                type: 'mcq',
                question: '“What if there is stromal involvement and an epithelial ulcer as well?”',
                options: [
                    'Treat the epithelial disease first at full antiviral dose; hold or minimise the steroid until the epithelium heals; involve the ophthalmologist.',
                    'Start the steroid at full strength straight away, since the stromal inflammation is the bigger threat; add an antiviral only if the ulcer grows.',
                    'Debride the epithelium and patch the eye for 48 hours; the steroid and the antiviral can then both start once the patch comes off.',
                    'Prophylactic aciclovir 400 mg bd only: the same low dose covers active epithelial disease and stromal inflammation together.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'A full-strength steroid on an active dendrite risks a geographic ulcer.',
                    2: 'Patching isn’t used, and debridement alone doesn’t treat stromal disease.',
                    3: 'The prophylactic dose is too low for active epithelial disease.'
                },
                explain: 'Treatment doses: aciclovir 400 mg five times daily, or valaciclovir 500 mg–1 g bd–tds depending on the reference; check your notes.',
                recall: 'The candidate quoted valaciclovir 1 g tds with Pred Forte bd “as per RANZCO”. The principle is right (full antiviral, little or no steroid until healed); quote doses you can defend from AMH or eTG.'
            }
        ]
    },
    {
        id: 'r2026-tue-cl-mk-central',
        category: 'cornea',
        title: 'A 2 mm Ulcer on the Visual Axis, He Showers in His Lenses',
        theme: 'Central CL-Related Microbial Keratitis',
        years: ['2026'],
        patient: 'Contact lens wearer (Tuesday 9:40, 11:00 and 11:20, Nicole Carnt).',
        stem: 'Photo: a red eye with a central or paracentral corneal infiltrate, about 2 mm, on the visual axis. AC cells grade 2.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“He wears contact lenses. What would you ask?”',
                points: [
                    'Lens type, schedule, overnight wear, solution and case, topping up',
                    'Water: showering, swimming, hot tubs, rinsing lenses or case in tap water (Acanthamoeba)',
                    'Onset, pain level, photophobia, discharge, VA change',
                    'Trauma, especially vegetable matter (fungal)',
                    'Drops already used, previous episodes, cold sores, steroid use'
                ],
                explain: 'He showered in his lenses: a risk factor for Acanthamoeba and Pseudomonas.'
            },
            {
                phase: '2. Differentials',
                type: 'multi',
                question: '“Differentials, and why?”',
                options: [
                    'Bacterial keratitis (Pseudomonas until proven otherwise)',
                    'Acanthamoeba keratitis (water exposure, pain out of proportion)',
                    'Fungal keratitis (feathery margins, satellites, plant trauma)',
                    'HSV keratitis',
                    'CLPU (but it is small, peripheral and has no AC reaction)',
                    'Pinguecula'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'A pinguecula is a conjunctival degeneration, not a corneal infiltrate.' },
                explain: 'The 9:40 and 11:20 candidates forgot Acanthamoeba, fungal or HSV: give all the infectious causes for a contact lens wearer.'
            },
            {
                phase: '3. AC grade',
                type: 'match',
                question: '“AC grade 1: how many cells?” Match each SUN grade to the cells in a 1 × 1 mm slit beam.',
                pairs: [
                    { label: 'Grade 0.5+', answer: '1–5 cells' },
                    { label: 'Grade 1+', answer: '6–15 cells' },
                    { label: 'Grade 2+', answer: '16–25 cells' },
                    { label: 'Grade 3+', answer: '26–50 cells' },
                    { label: 'Grade 4+', answer: 'More than 50 cells' }
                ],
                explain: 'Grade 0 is under one cell. This scale was asked in several rooms (“20 cells, what grade?” is 2+).'
            },
            {
                phase: '4. Management',
                type: 'mcq',
                question: '“How would you treat this patient?” (central, about 2 mm, AC cells, lens wearer)',
                options: [
                    'Refer the same day (central, on the axis, AC cells) for scrapes and possibly fortified drops; meanwhile cipro 0.3% q15min for 6 h, then hourly.',
                    'Ciprofloxacin 0.3% qid and review in a week; central ulcers heal faster than peripheral ones because the central cornea has more stem cells.',
                    'Chloramphenicol 0.5% every 2 hours and review in 48 hours, since it is first line in Australia for any corneal infection, lens related or not.',
                    'Prednisolone 1% hourly to limit scarring on the visual axis, adding an antibiotic only if the corneal culture comes back positive.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'qid is far too little for MK, and stem cells are at the limbus, not centrally.',
                    2: 'Chloramphenicol is bacteriostatic with poor Pseudomonas cover: not for CL-related MK.',
                    3: 'A steroid before the infection is controlled can worsen it, especially fungal, Acanthamoeba or HSV.'
                },
                explain: 'The 1-2-3 rule: 1+ AC cells, 2 mm or larger, or within 3 mm of the centre → scrape and consider fortified therapy. The 9:40 candidate backtracked to referral once they noticed the axis and the cells; examiners accepted it.'
            },
            {
                phase: '5. Pain',
                type: 'mcq',
                question: '“Anything for pain? How does it work, and what else does it do here?”',
                options: [
                    'Atropine 1% bd (or cyclopentolate): antimuscarinic; relaxes ciliary spasm, stabilises the blood–aqueous barrier, prevents synechiae.',
                    'Topical amethocaine 1% qid to take home: anaesthetic drops stop the pain completely and don’t slow the healing of the epithelium.',
                    'Topical NSAID (ketorolac) qid: relieves the pain and also has an antibacterial action that adds to the effect of the fluoroquinolone.',
                    'Atropine 1% bd: an alpha agonist that constricts the iris vessels, which reduces the cells in the AC and lowers the IOP.'
                ],
                answer: 0,
                why: {
                    1: 'Never give anaesthetic drops to take home: they delay healing and can cause corneal melt.',
                    2: 'NSAIDs have no antibacterial effect, and they can slow healing and risk melt in an ulcerated cornea.',
                    3: 'Atropine is antimuscarinic, not an alpha agonist.'
                },
                explain: 'The 11:00 candidate first said no cycloplegic, then yes: with AC cells, yes. Oral paracetamol or ibuprofen also help.'
            },
            {
                phase: '6. When to add a steroid',
                type: 'multi',
                question: '“When would you add a steroid, and what would get worse with one?”',
                options: [
                    'Only after the organism is controlled (clinical improvement, typically 48 h or more on antibiotics); ideally by or with the ophthalmologist',
                    'Fungal keratitis worsens with steroid',
                    'Acanthamoeba keratitis worsens with steroid (especially early)',
                    'HSV epithelial keratitis worsens with steroid',
                    'From day one, to limit the scar on the visual axis'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'SCUT: an early steroid didn’t improve outcomes overall, and it is dangerous if the diagnosis is wrong.' },
                explain: 'SCUT: adjunctive steroid didn’t improve VA overall at 3 months, with possible benefit in severe non-Nocardia ulcers started early. Not something to start in practice before the organism is known.'
            },
            {
                phase: '7. Worse at review',
                type: 'mcq',
                question: '“He comes back and it’s doubled in size (or it perforates on day two). What now?”',
                options: [
                    'Same-day referral to a corneal service: scrapes, fortified antibiotics, rethink the organism (fungal, Acanthamoeba); glue or graft if perforated.',
                    'Double the ciprofloxacin frequency and review in another 48 hours; ulcers often look worse at first before they start to look better on treatment.',
                    'Add prednisolone 1% to control the inflammation that is making the ulcer grow, and keep the antibiotic at the same frequency.',
                    'Switch to chloramphenicol, since resistance to fluoroquinolones is the usual reason a corneal ulcer keeps getting bigger.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'A worsening central ulcer on hourly treatment needs the hospital now, not another 48 hours.',
                    2: 'A steroid on a worsening, uncontrolled infection risks melt and perforation.',
                    3: 'Chloramphenicol is weaker against Pseudomonas, not a rescue drug.'
                },
                explain: 'Fortified: cefazolin 5% (Gram-positive) with tobramycin 1.3% or gentamicin 1.5% (Gram-negative), hourly with a loading dose.'
            }
        ]
    },
    {
        id: 'r2026-tue-aac',
        category: 'glaucoma',
        title: 'Hazy Cornea, Mid-Dilated Pupil, Haloes This Morning',
        theme: 'Acute Angle Closure: First Aid and What Comes Next',
        years: ['2026'],
        patient: 'Adult with a painful red eye that started this morning; haloes, no nausea (Tuesday 10:20 and 11:00, Angelica).',
        stem: 'Photo: very hazy cornea, mid-dilated pupil, intense conjunctival and ciliary injection. Pain 8/10. IOP 50 mmHg.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: 'The pupils are unequal. Which differentials should you consider?',
                options: [
                    'Primary acute angle closure (pupil block)',
                    'Secondary angle closure: phacomorphic, neovascular, uveitic with iris bombé',
                    'Posner-Schlossman or herpetic uveitis with high IOP',
                    'A pupil-involving CN III palsy (but that gives ptosis and a down-and-out eye, not a red painful eye with corneal oedema)',
                    'Acute anterior uveitis with low IOP',
                    'Subconjunctival haemorrhage'
                ],
                answers: [0, 1, 2, 3],
                why: {
                    4: 'AAU usually has low or normal IOP and a small pupil; 50 mmHg with a mid-dilated pupil isn’t AAU.',
                    5: 'A subconjunctival haemorrhage is painless with normal vision and IOP.'
                },
                explain: 'The 11:00 candidate mentioned CN III because of the anisocoria, then ruled it out: the eye isn’t down and out, and there is no ptosis.'
            },
            {
                phase: '2. Mechanism',
                type: 'mcq',
                question: '“Tell me the pathophysiology of AAC.”',
                options: [
                    'Relative pupil block: iris–lens contact traps aqueous behind the iris, which bows forward (bombé) and closes a narrow angle.',
                    'The ciliary body over-produces aqueous in response to dim light, overwhelming a normal, wide open trabecular meshwork.',
                    'Pigment released from the iris clogs the meshwork when the pupil dilates, so the pressure rises with the angle still open.',
                    'The lens dislocates backwards into the vitreous, pulling the iris back and stretching the angle closed from behind.'
                ],
                answer: 0,
                why: {
                    1: 'Aqueous production isn’t increased; the outflow is blocked.',
                    2: 'That is pigment dispersion with an open angle.',
                    3: 'A posteriorly dislocated lens deepens the AC; anterior dislocation can cause pupil block.'
                },
                explain: 'Risk factors: hyperopia, short axial length, a large or old lens, female, Asian ethnicity, older age, dim light or dilating drugs.'
            },
            {
                phase: '3. First aid',
                type: 'multi',
                question: '“How would you treat?” Which are part of in-practice first aid while arranging emergency referral?',
                options: [
                    'Timolol 0.5% one drop (check asthma, COPD, bradycardia, heart block)',
                    'Brimonidine 0.2% one drop (check MAOI or tricyclic use; avoid in infants)',
                    'Topical CAI such as brinzolamide 1% (check sulfonamide allergy)',
                    'Prednisolone acetate 1% to settle the inflammation',
                    'Oral acetazolamide 500 mg, where you can access and prescribe it, or at the hospital',
                    'Pilocarpine 2% straight away while the IOP is still 50, to pull the iris out of the angle'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'At very high IOP the sphincter is ischaemic and doesn’t respond; pilocarpine is given once the IOP is coming down, usually under 40.' },
                explain: 'Recheck IOP every 15–30 minutes; send to hospital by taxi or ambulance, not driving.'
            },
            {
                phase: '4. Pilocarpine',
                type: 'mcq',
                question: '“Why do you need ophthalmologist approval for pilocarpine, other than the IOP being under 40? If you were rural with no contact and the IOP was under 40, would you give it?”',
                options: [
                    'A miotic worsens lens-related or misdirection closure; if primary pupil block is likely and the IOP is falling, 2% is reasonable rurally.',
                    'Pilocarpine is a Schedule 8 drug, so only an ophthalmologist can authorise it; a rural optometrist can never give it, whatever the IOP.',
                    'Pilocarpine dilates the pupil, so it would close the angle further; it should only be used once a laser iridotomy has been done.',
                    'Pilocarpine raises IOP in every eye for the first hour, so it must be paired with an intravenous drug that only a hospital can give.'
                ],
                answer: 0,
                why: {
                    1: 'Pilocarpine isn’t Schedule 8; optometrists with the endorsement may use it.',
                    2: 'Pilocarpine constricts the pupil (miotic).',
                    3: 'It doesn’t raise IOP in every eye; its risk is in secondary closures where the lens is the problem.'
                },
                explain: 'Pilocarpine supply in Australia has been patchy; check what is available. One Tuesday candidate said it had been discontinued.',
                recall: 'The 10:20 candidate couldn’t say why approval was needed. The answer is that the mechanism must be pupil block: in phacomorphic closure or misdirection, a miotic makes it worse.'
            },
            {
                phase: '5. At the hospital',
                type: 'mcq',
                question: '“What will the ophthalmologist do? Will they do LPI straight away? When will it calm down?”',
                options: [
                    'Lower the IOP medically first (oral or IV acetazolamide, drops, sometimes mannitol); LPI once the cornea clears, often within a day or two.',
                    'LPI within minutes of arrival even through a cloudy cornea, since every hour of delay doubles the risk of permanent optic nerve damage.',
                    'Trabeculectomy the same day, since an angle that has closed once can never be opened again by laser or by lens extraction.',
                    'Oral steroids for a week before any laser, since the iris is too inflamed to treat until the inflammation has completely gone.'
                ],
                answer: 0,
                why: {
                    1: 'A hazy cornea makes LPI difficult; they clear it with pressure lowering first.',
                    2: 'Trabeculectomy isn’t first line; LPI or lens extraction is.',
                    3: 'Topical steroid is used, but LPI isn’t delayed for a week.'
                },
                explain: 'Topical steroid settles the inflammation (the 11:00 examiner seemed to want Pred Forte for the red eye).'
            },
            {
                phase: '6. Fellow eye and prognosis',
                type: 'mcq',
                question: '“Will they do the other eye? What is the prognosis, and how likely is the fellow eye to have an attack?”',
                options: [
                    'Yes: without LPI about half of fellow eyes have an attack within 5–10 years. Prognosis depends on how long and how high the IOP was.',
                    'No: the fellow eye has a very low risk (under 5%), and an LPI carries more risk than benefit, so the other eye is only watched.',
                    'Only if the fellow eye already has PAS on gonioscopy, since a narrow angle without PAS never closes acutely in practice.',
                    'Prognosis is always excellent once the IOP is lowered, with full recovery of vision and no long-term effects on the nerve or lens.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'The fellow eye risk is high (about 40–80% across studies).',
                    2: 'An occludable angle without PAS can close; that is the point of prophylaxis.',
                    3: 'Many eyes are left with optic nerve damage, PAS, iris atrophy or glaukomflecken.'
                },
                explain: 'The 10:20 candidate didn’t know the fellow eye risk: about 50% over 5–10 years is a safe number to quote.'
            }
        ]
    },
    {
        id: 'r2026-tue-myopic-advanced',
        category: 'glaucoma',
        title: 'A −7 Myope With a Tilted Disc and a Superior Altitudinal Loss',
        theme: 'Advanced POAG in a High Myope',
        years: ['2026'],
        patient: '−7 D myope; the 12:00 sitting gave a 60-year-old with IOP 23 (Tuesday 11:20 and 12:00, Angelica).',
        stem: 'Disc photo: tilted, large cup, marked peripapillary atrophy, an inferior wedge defect. The other eye looks the same.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: '“Point out the wedge defect. What are your differentials from the disc?”',
                options: [
                    'Glaucoma (POAG, or NTG if the IOP is normal)',
                    'Myopic tilted disc with PPA, which can mimic cupping and cause non-progressive field defects',
                    'Other optic neuropathy (ischaemic, compressive) if the disc is pale more than cupped',
                    'Tilted disc syndrome giving superotemporal defects that cross the vertical midline',
                    'Papilloedema'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Papilloedema gives swollen, elevated discs, not a large cup with a wedge defect.' },
                explain: 'Myopia is a risk factor for POAG, and myopic discs make glaucoma harder to judge: rely on change over time, the RNFL and repeatable fields.'
            },
            {
                phase: '2. The fields',
                type: 'reveal',
                text: 'Fields: right eye unremarkable apart from one depressed inferior point; left eye a dense superior altitudinal-like defect reaching fixation. Both reliable. MD left −9 dB.'
            },
            {
                phase: '3. Grade it',
                type: 'mcq',
                question: '“Assume it is POAG. Grade it.”',
                options: [
                    'Advanced: the MD says moderate on Mills (−6 to −12 dB), but loss within the central 10° makes it advanced (RANZCO).',
                    'Moderate: an MD between −6 and −12 dB decides it, and where the loss lies in the field doesn’t change the stage.',
                    'Early: myopic discs exaggerate field loss, so subtract 3 dB from the MD before staging, which brings it under −6.',
                    'End stage: any altitudinal defect means end-stage glaucoma, regardless of the MD or what the central points show.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Central involvement moves the stage up.',
                    2: 'There is no such correction; staging uses the field as measured.',
                    3: 'End stage means near-total loss or a central island only.'
                },
                explain: 'The 12:00 candidate first said moderate by Mills, then realised the central 10° made it advanced.'
            },
            {
                phase: '4. Target and treatment',
                type: 'mcq',
                question: 'IOP 23. “What is your treatment and target?”',
                options: [
                    'Latanoprost 0.005% nocte, aiming for at least 30% lower (about 16; AGIS: under 18 at every visit kept advanced fields stable).',
                    'Timolol 0.5% bd aiming for 10% lower; an advanced field doesn’t change the target, since only the onset of the disease sets it.',
                    'Observe for 6 months to confirm progression first, since a target can only be set once the rate of field loss is known.',
                    'Latanoprost aiming for 20% lower, exactly as in OHTS, since every glaucoma target in practice comes from that trial.'
                ],
                answer: 0,
                why: {
                    1: 'Advanced disease needs a lower target, not a smaller one.',
                    2: 'Advanced loss near fixation can’t wait 6 months untreated.',
                    3: 'OHTS was about preventing conversion in OHT, not treating advanced disease.'
                },
                explain: 'The 12:00 candidate said 30% to 16, mentioned the 4-month referral, and that PGAs are a precaution in active inflammation. Both examiners smiled.'
            },
            {
                phase: '5. Referral',
                type: 'mcq',
                question: '“Will you refer? What will the ophthalmologist do, considering it is advanced?”',
                options: [
                    'Yes, sooner than 4 months: RANZCO says advanced glaucoma is for the ophthalmologist (lower target, more drops, SLT, surgery).',
                    'No: an optometrist can co-manage all stages under the OBA guideline as long as the first referral happens within 12 months.',
                    'Yes, but only for cataract surgery, since lens extraction is the main treatment for advanced POAG in a high myope.',
                    'Yes, within 4 months, and they will usually stop the drops and observe, since advanced glaucoma rarely progresses further.'
                ],
                answer: 0,
                why: {
                    1: 'The OBA guideline sets 4 months for any glaucoma on treatment, and advanced glaucoma is excluded from collaborative care.',
                    2: 'Lens extraction is for angle closure; it isn’t the main treatment for POAG.',
                    3: 'Advanced glaucoma has the most to lose; it is treated more aggressively.'
                },
                explain: 'At the next visit: IOP, adherence, side effects, and a 10-2 for the central loss (the 11:20 candidate forgot the 10-2).'
            },
            {
                phase: '6. Aggressive treatment',
                type: 'multi',
                question: '“What would make the ophthalmologist treat more aggressively?”',
                options: [
                    'Younger age (more years of life to preserve)',
                    'Fast progression on serial fields',
                    'Advanced or centre-involving loss',
                    'Monocular patient, or the fellow eye already badly affected',
                    'Secondary glaucoma (PXF, PDS) or a high untreated IOP',
                    'Disc haemorrhages or thin CCT',
                    'Brown irides'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                why: { 6: 'Iris colour affects PGA side effects (darkening), not how aggressively to treat.' },
                explain: 'Target IOP is individual: stage, rate, life expectancy and risk factors.'
            },
            {
                phase: '7. Only down to 20',
                type: 'mcq',
                question: '“At review the IOP has only dropped from 23 to 20. What do you do?”',
                options: [
                    'Check adherence and technique; then switch (another class, or bimatoprost, which lowers a little more) or add a drug; tell the ophthalmologist.',
                    'Keep latanoprost unchanged for another 6 months, since prostaglandins take a full year of daily use to reach their peak IOP-lowering effect.',
                    'Add travoprost on top of latanoprost so the patient is on two prostaglandins, which doubles the uveoscleral outflow.',
                    'Stop all drops: a drop of only 3 mmHg proves that this glaucoma isn’t pressure related, so lowering IOP can’t help.'
                ],
                answer: 0,
                why: {
                    1: 'PGAs reach their effect in 2–6 weeks.',
                    2: 'Two PGAs together don’t add and may raise IOP.',
                    3: 'A poor response to one drug says nothing about pressure dependence.'
                },
                explain: 'The 12:00 candidate first said “switch to a beta blocker”; Angelica asked “are you sure?”, and they changed to bimatoprost. Both are defensible. Explain why: bimatoprost acts on prostamide receptors and lowers IOP slightly more than latanoprost, with more hyperaemia.'
            },
            {
                phase: '8. PGA side effects',
                type: 'mcq',
                question: '“What’s a systemic side effect of a PGA?”',
                options: [
                    'Rare: headache, flu-like or upper respiratory symptoms, muscle aches, occasional asthma worsening.',
                    'Bradycardia and bronchospasm in most patients, exactly as with timolol and the other beta blockers.',
                    'Drowsiness, fatigue and dry mouth in most adults, exactly as with brimonidine and the alpha agonists.',
                    'Metallic taste and tingling fingers in most patients, exactly as with oral acetazolamide.'
                ],
                answer: 0,
                why: {
                    1: 'That is the beta blocker profile.',
                    2: 'That is the alpha agonist profile.',
                    3: 'That is the oral CAI profile.'
                },
                explain: 'PGAs are mainly local: hyperaemia, lash growth, iris and periocular darkening, periorbital fat loss (PAP), CMO in risk eyes, HSV and uveitis reactivation.',
                recall: 'The candidate said “respiratory?” and Angelica said “you were right”. Systemic effects of PGAs are uncommon, but they exist.'
            }
        ]
    },
    {
        id: 'r2026-tue-demodex-doxy',
        category: 'allergy',
        title: 'Cylindrical Collarettes, Then a Run on Doxycycline',
        theme: 'Demodex and Staphylococcal Blepharitis, Oral Antibiotics',
        years: ['2026'],
        patient: 'Adult; lash photo taken looking down (Tuesday 1:00 with Elizabeth and Lily, and 3:20).',
        stem: 'Photo of the lashes: cylindrical collarettes (sleeves) at the lash bases, debris, lid margin redness.',
        steps: [
            {
                phase: '1. Diagnosis and differentials',
                type: 'multi',
                question: '“What do you see, and what are your differentials?”',
                options: [
                    'Demodex blepharitis (cylindrical dandruff is pathognomonic)',
                    'Staphylococcal anterior blepharitis (hard crusts, collarettes)',
                    'Seborrhoeic blepharitis (greasy, waxy scales)',
                    'Posterior blepharitis / MGD',
                    'Phthiriasis (lice and nits on the lashes)',
                    'Allergic conjunctivitis with giant papillae'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Giant papillae are on the tarsal conjunctiva, not the lashes.' },
                explain: 'Lice and nits can look similar at low magnification: worth naming.'
            },
            {
                phase: '2. Why treat',
                type: 'viva',
                question: '“Why would you want to treat this? How does it cause dry eye?”',
                points: [
                    'Symptoms and quality of life: itch, burning, crusting',
                    'Mites and debris block the meibomian glands → MGD and evaporative dry eye',
                    'Inflammation and bacterial load on the lid margin',
                    'Complications: hordeolum and chalazion, preseptal cellulitis, marginal keratitis, phlyctenulosis',
                    'Contact lens intolerance; risk before eye surgery'
                ],
                explain: 'The 3:20 candidate linked debris and mites to MGD, hordeolum, preseptal and orbital cellulitis.'
            },
            {
                phase: '3. Treatment by type',
                type: 'match',
                question: 'Match each blepharitis to its main treatment.',
                pairs: [
                    { label: 'Demodex', answer: 'Tea tree oil (terpinen-4-ol) lid wipes or foam for 6+ weeks; in-office debridement (BlephEx, Zest)' },
                    { label: 'Staphylococcal', answer: 'Lid hygiene and warm compresses; chloramphenicol 1% ointment to the lid margins' },
                    { label: 'Seborrhoeic', answer: 'Lid hygiene; treat the scalp and face (antidandruff shampoo)' },
                    { label: 'MGD with rosacea', answer: 'Warm compresses and expression; oral doxycycline for its anti-inflammatory effect' }
                ],
                explain: 'Lotilaner 0.25% is approved for Demodex blepharitis overseas; check whether it is available here before naming it in the oral.'
            },
            {
                phase: '4. Chloramphenicol dose',
                type: 'mcq',
                question: '“Chlorsig ointment twice a day: why two? Are you sure?”',
                options: [
                    'Staph blepharitis: 1% ointment to the lid margins at night (or up to qid) for 2–4 weeks; drops 0.5% qid. Don’t under-dose.',
                    'Twice a day is the only licensed dose for the ointment, since using it more often causes toxic keratitis in every patient.',
                    'Once a week is enough, because the ointment binds to the lashes and keeps releasing the drug for the next seven days.',
                    'Hourly for the first two days, as for microbial keratitis, then twice daily to the lid margins until the crusting clears.'
                ],
                answer: 0,
                why: {
                    1: 'The ointment can be used up to qid on the eye; at night on the lid margin is common for blepharitis.',
                    2: 'There is no slow-release effect.',
                    3: 'Blepharitis doesn’t need loading doses.'
                },
                explain: '“Why ointment?” It stays on the lid margin, where the bacteria are, and can be rubbed in. It blurs, so it suits night-time; good for children; fewer doses.',
                recall: 'The 3:20 candidate first said bd “to reach minimum concentration”, then corrected to qid when asked “are you sure?”. Know a defensible regimen.'
            },
            {
                phase: '5. Doxycycline',
                type: 'multi',
                question: '“When would you use doxycycline?”',
                options: [
                    'MGD and posterior blepharitis, especially with rosacea',
                    'Recurrent marginal keratitis',
                    'Phlyctenulosis',
                    'Recurrent corneal erosion (MMP inhibition)',
                    'Recurrent chalazia',
                    'An acute hordeolum as first-line treatment'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'An acute hordeolum is treated with warm compresses; antibiotics only if it spreads (preseptal cellulitis).' },
                explain: 'Doxycycline 50–100 mg daily for 6–12 weeks. Not under 8 years or in pregnancy or breastfeeding (teeth and bone); photosensitivity; take with water, upright. Azithromycin is the alternative.'
            },
            {
                phase: '6. Hordeolum',
                type: 'mcq',
                question: '“How would you treat a hordeolum? Why not doxycycline first?”',
                options: [
                    'Warm compresses and lid hygiene; if it spreads (preseptal cellulitis), oral amoxicillin–clavulanate or cephalexin via the GP.',
                    'Doxycycline 200 mg daily for 3 months first line, since it is the only oral antibiotic that reaches the lid in useful amounts.',
                    'Topical prednisolone qid for two weeks, since a hordeolum is sterile inflammation rather than an infection.',
                    'Incise and drain it in the practice under topical anaesthetic on the first visit, before it has a chance to spread.'
                ],
                answer: 0,
                why: {
                    1: 'Doxycycline isn’t first line for an acute infection, and other oral antibiotics reach the lids well.',
                    2: 'A hordeolum is an acute staphylococcal infection of a lash follicle or gland.',
                    3: 'Incision and drainage is a procedure for persistent lesions, done by a doctor.'
                },
                explain: 'The candidate named Augmentin Duo (amoxicillin 875 mg / clavulanate 125 mg) or Keflex (cephalexin).'
            },
            {
                phase: '7. Doxycycline vs amoxicillin',
                type: 'mcq',
                question: '“Why doxycycline rather than amoxicillin for blepharitis?”',
                options: [
                    'Doxycycline is anti-inflammatory at low dose (inhibits MMPs and bacterial lipases); amoxicillin has no such effect.',
                    'Amoxicillin doesn’t kill staphylococci at all, so it can never be used for any infection of the lids or around the eye.',
                    'Doxycycline is a beta-lactam that kills Demodex mites directly, which amoxicillin can’t do at any dose.',
                    'Amoxicillin can’t be taken with food, so compliance is much worse than with doxycycline over a long course.'
                ],
                answer: 0,
                why: {
                    1: 'Amoxicillin (especially with clavulanate) treats staphylococcal infections such as preseptal cellulitis.',
                    2: 'Doxycycline is a tetracycline (30S), and doesn’t kill Demodex.',
                    3: 'Amoxicillin can be taken with food.'
                },
                explain: 'Tetracyclines bind the 30S subunit.'
            }
        ]
    },
    {
        id: 'r2026-tue-pxg-systemic-bb',
        category: 'glaucoma',
        title: 'PXF on Systemic Beta Blockers, and Why Watch Closely',
        theme: 'PXF Glaucoma: Fast, Spiky, Both Eyes',
        years: ['2026'],
        patient: 'Older adult with hypertension, already on an oral beta blocker; 65-year-old Caucasian man in another room, NCT R 25, L 16 (Tuesday 1:00 and 1:20, Elizabeth).',
        stem: 'Photo: white flaky material on the anterior lens capsule in a bullseye pattern.',
        steps: [
            {
                phase: '1. Who gets PXF',
                type: 'multi',
                question: '“Pseudoexfoliation signs: what is the typical population?”',
                options: [
                    'Older adults (rare under 50, rising steeply with age)',
                    'Scandinavian, Greek and Middle Eastern ancestry; also common in some other groups',
                    'LOXL1 gene variants',
                    'Often unilateral at first, becoming bilateral',
                    'Young myopic men'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Young myopic men is the PDS profile.' },
                explain: 'It is a systemic disease: fibrillar material in skin, heart, lungs and blood vessels, with possible links to vascular disease.'
            },
            {
                phase: '2. Signs',
                type: 'multi',
                question: '“Say it is PXF glaucoma. What signs?”',
                options: [
                    'Bullseye of material on the anterior capsule (central disc, clear zone, peripheral band)',
                    'Material on the pupil margin; loss of the pupillary ruff; peripupillary TIDs (moth-eaten)',
                    'Gonioscopy: patchy, uneven TM pigment and a Sampaolesi line',
                    'Poor dilation, phacodonesis (weak zonules)',
                    'Mid-peripheral radial spoke-like TIDs and a Krukenberg spindle as the main sign',
                    'Asymmetric IOP, often higher in the more affected eye'
                ],
                answers: [0, 1, 2, 3, 5],
                why: { 4: 'Mid-peripheral spoke TIDs and a Krukenberg spindle are PDS.' },
                explain: 'In PXF the TIDs are at the pupil margin; in PDS they are mid-peripheral.'
            },
            {
                phase: '3. Altitudinal field',
                type: 'multi',
                question: 'In the 1:20 room the field was a centrocaecal or altitudinal-looking advanced defect. “What else causes an altitudinal defect, and how would you rule them out?”',
                options: [
                    'NAION: sudden, painless; disc swelling then sectoral pallor; vascular risk factors and a crowded “disc at risk”',
                    'AAION (giant cell arteritis): over 50, headache, scalp tenderness, jaw claudication, polymyalgia; urgent ESR, CRP',
                    'Optic neuritis: younger, painful eye movements, colour loss, RAPD',
                    'BRAO or hemi-retinal vein occlusion',
                    'Pituitary adenoma, which gives a monocular altitudinal defect'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Chiasmal lesions give bitemporal defects that respect the vertical midline.' },
                explain: 'Glaucoma: cupping matches the field and pallor isn’t out of proportion.'
            },
            {
                phase: '4. Treatment choice',
                type: 'mcq',
                question: '“He already takes an oral beta blocker for hypertension. Which drop?”',
                options: [
                    'A PGA (latanoprost 0.005% nocte): topical timolol adds little on top of a systemic beta blocker and adds side effects.',
                    'Timolol 0.5% bd: being on a systemic beta blocker means his body is used to them, so it is the safest drop to choose.',
                    'Pilocarpine 2% qid, since miotics are first line in PXF to stop the iris rubbing material off the lens.',
                    'No drops: PXF glaucoma only responds to surgery, so refer him for a trabeculectomy straight away.'
                ],
                answer: 0,
                why: {
                    1: 'Systemic beta blockers blunt the IOP effect of topical timolol, and the systemic effects add up (bradycardia, hypotension).',
                    2: 'Pilocarpine isn’t first line; it is poorly tolerated and can worsen posterior synechiae.',
                    3: 'PXG responds to drops and SLT; surgery is for failure.'
                },
                explain: '“How do PGAs work?” They increase uveoscleral outflow by remodelling the ciliary muscle extracellular matrix (MMPs). The 1:00 candidate nearly said “decrease” before correcting to increase outflow.'
            },
            {
                phase: '5. Target',
                type: 'mcq',
                question: 'The 1:00 field was a nasal step (early); the 1:20 field was advanced. “What target?”',
                options: [
                    'Early: at least 25% lower (EMGT). Advanced: under 18 at every visit (AGIS), often near 50% lower in PXG.',
                    'About 10% lower in both eyes, since PXG responds less to drops than POAG and bigger drops are unrealistic.',
                    'The same for both stages: 20% lower, exactly as in OHTS, since stage doesn’t change the target.',
                    'Normal IOP for age: any reading under 21 mmHg is the target, whatever the stage of the field loss.'
                ],
                answer: 0,
                why: {
                    1: 'Too small: PXG progresses faster.',
                    2: 'OHTS was about OHT; advanced disease needs a lower target.',
                    3: 'A fixed 21 ignores stage, rate and risk.'
                },
                explain: 'EMGT: each 1 mmHg lower was about 10% less risk of progression, and PXF itself doubled the risk.',
                recall: 'The 1:20 candidate said EMGT first, was told “that’s early manifest, this is advanced”, and switched to AGIS: under 18.'
            },
            {
                phase: '6. Why watch closely',
                type: 'multi',
                question: '“Why would you monitor them more closely? Any other risks with PXF?”',
                options: [
                    'IOP is higher, fluctuates more and spikes, so progression is faster than POAG',
                    'The fellow eye can develop PXF and glaucoma',
                    'Weak zonules: phacodonesis, lens subluxation, complicated cataract surgery',
                    'Poor dilation, and pigment release after dilating can spike the IOP',
                    'It is a self-limiting condition that burns out with age'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'PXF doesn’t burn out; it is pigment dispersion that can regress with age.' },
                explain: '“Why does PXG progress fast?” Higher, spikier IOP from fibrillar material and pigment blocking the meshwork. The 1:20 candidate said “it rubs against the TM”; the examiner wanted the IOP spikes.'
            },
            {
                phase: '7. Review',
                type: 'mcq',
                question: '“When do you review, and what do you check?”',
                options: [
                    '4–6 weeks after starting: IOP at the same time of day, adherence, technique and side effects; repeat baseline fields.',
                    'In 12 months: PGAs take a year to work, so an earlier review would only show an unchanged pressure.',
                    'The next day, then weekly for the first 6 months, since all PXG patients are at risk of acute angle closure on any day.',
                    'No review needed: once on a PGA, the patient only needs to see the ophthalmologist from then on.'
                ],
                answer: 0,
                why: {
                    1: 'PGAs work within weeks.',
                    2: 'Daily review isn’t needed for open-angle PXG.',
                    3: 'Optometrists usually share care; the first review checks effect and tolerability.'
                },
                explain: 'Thin CCT here: GAT underestimates the IOP, and thin CCT is a risk factor (OHTS).'
            }
        ]
    },
    {
        id: 'r2026-tue-aau-referral',
        category: 'uveitis',
        title: 'The Most Prominent Feature Is the Hypopyon',
        theme: 'AAU: Hypopyon, IOP and When to Refer',
        years: ['2026'],
        patient: 'Young adult with a hypopyon; recurrent in some rooms (Tuesday 1:20, 2:40 and 3:00 with Lily; Wednesday 1:00 with Ereeny).',
        stem: 'Photo: an obvious hypopyon, ciliary flush and conjunctival injection. The examiner asks for the most prominent feature first.',
        steps: [
            {
                phase: '1. What you see',
                type: 'mcq',
                question: '“What’s the most prominent feature, and what is it?”',
                options: [
                    'A hypopyon: white cells settled in the inferior anterior chamber, a sign of severe inflammation.',
                    'Conjunctival hyperaemia: diffuse injection of the bulbar conjunctiva, worst towards the fornices.',
                    'A corneal infiltrate: a white stromal opacity at the inferior limbus with an overlying defect.',
                    'A hyphaema: red blood cells layered in the inferior anterior chamber after a blunt injury.'
                ],
                answer: 0,
                why: {
                    1: 'It is there, but it isn’t the most prominent feature; one candidate started there and was redirected.',
                    2: 'An infiltrate is in the cornea; a hypopyon has a fluid level and moves with head position.',
                    3: 'A hyphaema is blood, red rather than white.'
                },
                explain: 'Lead with the key sign; examiners want the most important finding first, not a description from outside in.'
            },
            {
                phase: '2. Causes of hypopyon',
                type: 'multi',
                question: '“What can cause a hypopyon?”',
                options: [
                    'HLA-B27 acute anterior uveitis',
                    'Severe microbial keratitis',
                    'Endophthalmitis (after surgery, trauma or endogenous)',
                    'Behçet’s disease',
                    'Masquerade: lymphoma, leukaemia, retinoblastoma in a child',
                    'Allergic conjunctivitis'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Allergic conjunctivitis doesn’t involve the anterior chamber.' },
                explain: 'Thursday’s 2:00 room asked BK vs AAU with a hypopyon: an ulcer (epithelial and stromal loss) with an infiltrate means keratitis.'
            },
            {
                phase: '3. IOP',
                type: 'mcq',
                question: '“What would you expect the IOP to be, and why could it go up?”',
                options: [
                    'Usually low at first (ciliary shutdown); it can rise from trabeculitis, debris in the meshwork, PAS, or later a steroid response.',
                    'Always very high from the start because the hypopyon blocks the angle, so start a beta blocker straight away in every case.',
                    'It never changes in uveitis: the IOP stays where it was, so any change in pressure means there is a second diagnosis.',
                    'Low throughout the attack, since steroids lower IOP in uveitis by reducing aqueous production from the ciliary body.'
                ],
                answer: 0,
                why: {
                    1: 'Most HLA-B27 AAU starts with low or normal IOP.',
                    2: 'IOP changes are common in uveitis.',
                    3: 'Steroids can raise IOP (steroid response).'
                },
                explain: 'Herpetic uveitis and Posner-Schlossman are the classic high-IOP uveitis.'
            },
            {
                phase: '4. Posterior signs',
                type: 'multi',
                question: '“Why dilate? What would you see with posterior involvement?”',
                options: [
                    'Vitreous cells, haze, snowballs',
                    'Snowbanking at the pars plana (intermediate uveitis)',
                    'Retinal vasculitis, vessel sheathing, periphlebitis',
                    'Retinitis or choroiditis lesions',
                    'Cystoid macular oedema',
                    'Drusen'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Drusen are age-related deposits under the RPE, not inflammation.' },
                explain: 'Measure the IOP before dilating.'
            },
            {
                phase: '5. Dosing by grade',
                type: 'match',
                question: '“Management for grade 1, 2, 3 and 4 cells.” Match a typical starting regimen (prednisolone acetate 1%).',
                pairs: [
                    { label: 'Grade 0.5–1+', answer: 'qid, review in about a week' },
                    { label: 'Grade 2+', answer: 'Hourly (some give a short loading dose first)' },
                    { label: 'Grade 3+', answer: 'Every 15 minutes for the first 1–2 hours, then hourly' },
                    { label: 'Grade 4+ or hypopyon', answer: 'Intensive loading dose and same-day ophthalmology referral' }
                ],
                explain: 'Taper only after a 2-step reduction (or zero cells), then slowly. Add atropine 1% bd or cyclopentolate. Regimens vary: give one you can defend.'
            },
            {
                phase: '6. Atropine',
                type: 'multi',
                question: '“What else can atropine do?” (“Is that all? What else?”)',
                options: [
                    'Relieves pain from ciliary spasm',
                    'Breaks and prevents posterior synechiae',
                    'Stabilises the blood–aqueous barrier (less protein and cell leak)',
                    'Dilates the pupil so you can see the fundus',
                    'Lowers IOP by reducing aqueous production'
                ],
                answers: [0, 1, 2],
                why: {
                    3: 'It does dilate, but that isn’t its therapeutic role in uveitis; one candidate said this and got a long silence.',
                    4: 'Atropine doesn’t reduce aqueous production.'
                },
                explain: 'Thursday’s 11:40 candidate added that atropine may need tds–qid in severe inflammation because the inflamed eye metabolises it faster.'
            },
            {
                phase: '7. When to refer',
                type: 'multi',
                question: '“What else would make you refer?”',
                options: [
                    'Hypopyon or grade 4+ cells',
                    'Bilateral, recurrent or chronic disease (systemic work-up)',
                    'Granulomatous KPs or iris nodules',
                    'Posterior segment involvement',
                    'No response or worse at 24–48 h on treatment',
                    'Raised IOP that doesn’t respond',
                    'Grade 1+ cells in a first, unilateral episode that is improving'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                why: { 6: 'Mild first-episode unilateral AAU that responds can be managed by an endorsed optometrist.' },
                explain: 'Rural with no ophthalmologist: start treatment and refer to the GP for bloods and imaging with your diagnosis.'
            },
            {
                phase: '8. HLA-B27',
                type: 'viva',
                question: '“Who does this typically affect? What condition, and how would you ask about it?”',
                points: [
                    'Young adults, more often men (20–40)',
                    'Ankylosing spondylitis: low back pain and stiffness worse in the morning, better with exercise',
                    'Reactive arthritis: urethritis, conjunctivitis, arthritis after gut or genital infection',
                    'Psoriatic arthritis (skin and nail changes), IBD (Crohn’s, UC: bowel symptoms)',
                    'Review of systems by area: skin, joints, lungs, gut, urinary, neuro, mouth and genital ulcers (Behçet’s)'
                ],
                explain: 'The 2:40 candidate guessed “old” for the demographic; it is young males.'
            }
        ]
    },
    {
        id: 'r2026-tue-ntg-drug-choice',
        category: 'glaucoma',
        title: 'Mother Had Glaucoma at 50, She Has Raynaud’s',
        theme: 'NTG: Choosing a Drop Around the History',
        years: ['2026'],
        patient: '45-year-old woman, Asian in one room; mother diagnosed with glaucoma at 50; Raynaud’s; herpes at 30 (or idiopathic uveitis at 30 in another room) (Tuesday 3:00 and 3:20, Elizabeth).',
        stem: '24-2 field: indices within normal limits apart from the GHT, with an inferior arcuate defect reaching near fixation. MD −2 dB.',
        steps: [
            {
                phase: '1. GHT',
                type: 'mcq',
                question: '“What does the GHT mean?”',
                options: [
                    'The Glaucoma Hemifield Test compares five matched zones above and below the horizontal midline for asymmetry.',
                    'It compares the right eye with the left eye at each matching point to find loss that is worse in one eye.',
                    'It measures how often the patient responds to a target placed in the blind spot, as a check of fixation.',
                    'It is the average of all the total deviation values in the field, weighted towards the central points.'
                ],
                answer: 0,
                why: {
                    1: 'Each eye is analysed separately.',
                    2: 'That is fixation losses (Heijl-Krakau).',
                    3: 'That is closer to MD.'
                },
                explain: 'Because it compares upper and lower hemifields, a neuro defect respecting the vertical midline can still flag the GHT.'
            },
            {
                phase: '2. Grade',
                type: 'mcq',
                question: '“MD is −2. Is it early, or more, since it involves the central 10°?”',
                options: [
                    'More than early: loss in the central 10° makes it advanced by the RANZCO definition, despite an MD of −2.',
                    'Early: MD −2 is the deciding number, and the central points only matter once the MD is worse than −12.',
                    'Moderate: loss in the central 10° moves the stage up by exactly one level from what the MD says.',
                    'It can’t be graded: a GHT outside normal limits means the field is unreliable and must be repeated.'
                ],
                answer: 0,
                why: {
                    1: 'Location matters in both Mills and RANZCO.',
                    2: 'There is no “one stage” rule.',
                    3: 'The GHT is a probability test, not a reliability index.'
                },
                explain: 'The 3:00 candidate hadn’t studied central involvement and guessed advanced: the right answer here.'
            },
            {
                phase: '3. Differentials',
                type: 'multi',
                question: '“What would your differentials be? What field do you expect in NAION, and what in-office test?”',
                options: [
                    'NTG or POAG (with a family history)',
                    'Secondary glaucoma: PDS, PXF, angle recession, previous uveitic or steroid glaucoma',
                    'NAION: altitudinal (respects the horizontal midline), disc swelling then pallor',
                    'Optic neuritis, AAION, compressive lesions',
                    'Ishihara is the best in-office test for acquired optic neuropathy'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Ishihara screens red–green congenital defects; for acquired loss use a red cap test, D-15 or HRR.' },
                explain: 'The 3:00 candidate said Ishihara after a long pause and was walked back to D-15.'
            },
            {
                phase: '4. Herpes and PGAs',
                type: 'mcq',
                question: '“She had herpes at 30. Is that a precaution or a contraindication to a PGA?”',
                options: [
                    'A precaution: PGAs have been linked to HSV keratitis reactivation; use with caution, warn and review.',
                    'An absolute contraindication: a PGA can never be used in anyone who has had herpes anywhere on the body.',
                    'Irrelevant: PGAs have no link with herpes at all, so there is nothing to consider or discuss with her.',
                    'A contraindication only if the herpes was genital, since that strain is the one that reactivates in the eye.'
                ],
                answer: 0,
                why: {
                    1: 'It is a precaution, not an absolute contraindication.',
                    2: 'Reactivation has been reported.',
                    3: 'Ocular HSV history is what matters.'
                },
                explain: 'Uveitis history is also a precaution (PGAs are pro-inflammatory). In the 3:20 room the uveitis was idiopathic and resolved: cautious use with monitoring is reasonable.'
            },
            {
                phase: '5. Timolol and Raynaud’s',
                type: 'mcq',
                question: '“Would you use timolol?”',
                options: [
                    'Cautiously, if at all: beta blockers can worsen Raynaud’s, and may deepen nocturnal hypotension in NTG.',
                    'Yes, it is first line in NTG because it improves optic nerve blood flow in vasospastic patients like her.',
                    'Yes: Raynaud’s is an indication for beta blockers, because they dilate the small peripheral vessels.',
                    'Only the gel form, since gel-forming timolol isn’t absorbed into the bloodstream at all from the eye.'
                ],
                answer: 0,
                why: {
                    1: 'There is no evidence timolol helps vasospastic NTG; it may lower nocturnal perfusion.',
                    2: 'Beta blockers can cause peripheral vasoconstriction.',
                    3: 'Gel forms reduce but don’t abolish systemic absorption.'
                },
                explain: 'LoGTS: brimonidine had less field progression than timolol in NTG (with a high dropout rate).'
            },
            {
                phase: '6. Plan',
                type: 'viva',
                question: '“What is your management? When do you refer and review?”',
                points: [
                    'Diagnosis: NTG (open angles, normal IOP, structure–function concordance)',
                    'PGA (latanoprost 0.005% nocte) if no contraindication, with a 30% target (CNTGS)',
                    'Refer within 4 months of starting treatment (OBA); sooner for advanced loss',
                    'Review at 4–6 weeks: IOP, side effects, adherence; repeat the field to build a baseline',
                    'Ask the GP about vascular factors and the timing of any antihypertensive'
                ],
                explain: 'Family history in a first-degree relative diagnosed young is a strong risk factor.'
            }
        ]
    },
    // ---- Wednesday 25 November. Morning: Elizabeth and Angelica. Afternoon: Ereeny and Rebecca.
    {
        id: 'r2026-wed-mk-fungal-scar',
        category: 'cornea',
        title: 'Peripheral Infiltrate in a Lens Wearer: Hypopyon, Plant Trauma, a Scar',
        theme: 'CL Microbial Keratitis: What-If Questions',
        years: ['2026'],
        patient: 'Contact lens wearer with painful, photophobic eyes; a 28-year-old woman who slept in daily disposables over the weekend in another room (Wednesday 9:20 and 9:40 with Elizabeth; 2:40 and 3:00 with Ereeny).',
        stem: 'Photo: lid oedema, conjunctival and limbal injection, a 2–2.5 mm inferotemporal paracentral infiltrate with an epithelial defect, AC cells 2+.',
        steps: [
            {
                phase: '1. Non-CL differentials',
                type: 'multi',
                question: '“What are your differentials if she wasn’t a contact lens wearer?”',
                options: [
                    'Bacterial keratitis after trauma, surgery, exposure or ocular surface disease',
                    'Fungal keratitis (plant trauma, rural, warm climates)',
                    'HSV stromal or necrotising keratitis',
                    'Marginal (staphylococcal) keratitis if peripheral with a clear zone',
                    'Peripheral ulcerative keratitis from rheumatoid arthritis or vasculitis',
                    'CLPU'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'CLPU needs contact lens wear.' },
                explain: 'The 9:40 room asked contact lens and non-contact lens differentials separately.'
            },
            {
                phase: '2. Fungal signs',
                type: 'multi',
                question: '“What if she had vegetative trauma? What are the signs of fungal keratitis?”',
                options: [
                    'Feathery or hyphate margins',
                    'Satellite lesions',
                    'Dry, raised, grey-white or rough texture',
                    'Endothelial plaque, hypopyon',
                    'Slower, more indolent course than bacterial',
                    'Radial perineuritis'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Radial perineuritis is an early sign of Acanthamoeba.' },
                explain: 'Filamentous fungi (Fusarium, Aspergillus) follow plant trauma; Candida follows ocular surface disease. Treatment is natamycin 5% via the hospital; steroids make it worse.'
            },
            {
                phase: '3. Hypopyon',
                type: 'mcq',
                question: '“What if she had a hypopyon? Would you treat it in your practice?”',
                options: [
                    'No: a hypopyon means severe MK; refer the same day for scrapes and fortified drops (start a fluoroquinolone meanwhile).',
                    'Yes: a hypopyon in MK is sterile inflammation, so add a steroid to settle it and manage the whole case in practice.',
                    'Yes: double the ciprofloxacin frequency and review in a week, since a hypopyon takes days to show any change.',
                    'No, and stop all drops until the hospital sees her, so that the culture isn’t affected by the antibiotic.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'It is often sterile, but it signals severe infection; a steroid now is dangerous.',
                    2: 'A week is far too long for severe MK.',
                    3: 'Don’t leave severe MK untreated; scrape first if you can, but start treatment.'
                },
                explain: 'The 3:00 candidate thought the suspected organism was Pseudomonas: right for a lens wearer.'
            },
            {
                phase: '4. Rural',
                type: 'mcq',
                question: '“You are rural with no nearby hospital or ophthalmologist. Does your management change?”',
                options: [
                    'Start a fluoroquinolone intensively day and night, atropine and analgesia; phone an ophthalmologist; transfer if not better at 24 h.',
                    'No treatment until she can reach the city hospital, since any drops started now would mask the culture result for the hospital.',
                    'Chloramphenicol qid and a review in a week, since rural patients can’t be expected to come back every day.',
                    'Bandage contact lens to protect the ulcer while she travels, with lubricants and a review when she gets back.'
                ],
                answer: 0,
                why: {
                    1: 'Delay makes MK worse; start empiric treatment.',
                    2: 'Chloramphenicol qid is inadequate for CL-related MK.',
                    3: 'A bandage lens on an infected ulcer is contraindicated.'
                },
                explain: 'Telehealth with an ophthalmologist counts. Daily review (by you or a local doctor) is still needed.'
            },
            {
                phase: '5. Worse next day',
                type: 'mcq',
                question: '“What if she came back the next day and it was worse?”',
                options: [
                    'Refer the same day: scrapes and cultures, fortified cefazolin with tobramycin or gentamicin; rethink fungal or Acanthamoeba.',
                    'Continue the same drops for another 5 days, since microbial keratitis always looks worse for a week before it starts to improve.',
                    'Add prednisolone 1% to calm the inflammation that is driving the enlargement, keeping the antibiotic the same.',
                    'Reduce the drops to qid, because hourly dosing is toxic to the epithelium and is what is causing the worsening.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'It can look worse at 24 h, but a clearly worsening ulcer needs escalation, not more waiting.',
                    2: 'A steroid on an uncontrolled infection risks melt.',
                    3: 'Toxicity is possible later, but an enlarging ulcer at 24 h is infection until proven otherwise.'
                },
                explain: 'Indications for fortified: large (over 2 mm), central, deep, hypopyon or many cells, failure of monotherapy, or an elderly or one-eyed patient.'
            },
            {
                phase: '6. The scar',
                type: 'mcq',
                question: '“She is worried about the cosmesis of the residual scar. What can be done?”',
                options: [
                    'Scars fade over months; later a rigid or scleral lens, PTK for superficial scars, a tinted lens, or a graft if deep and central.',
                    'Nothing: corneal scars are permanent and can never be improved by any contact lens, laser or surgery, so she must accept it.',
                    'Prednisolone 1% qid for a year to dissolve the scar, started as soon as the infection has healed completely.',
                    'A laser iridotomy beside the scar to let more light past it, which also hides the white mark cosmetically.'
                ],
                answer: 0,
                why: {
                    1: 'Several options exist, and many scars thin over months.',
                    2: 'Long-term steroid risks cataract, glaucoma and reinfection; it doesn’t dissolve a mature scar.',
                    3: 'LPI has no role in corneal scarring.'
                },
                explain: 'Advice for a lens wearer who slept in lenses: no overnight wear, no water contact, daily disposables, case hygiene, and a backup pair of glasses.'
            }
        ]
    },
    {
        id: 'r2026-wed-ntg-nasal-step',
        category: 'glaucoma',
        title: 'A Nasal Step, a 2 mmHg Response, and Then the Neuro Questions',
        theme: 'NTG Management and Field Mimics',
        years: ['2026'],
        patient: 'Adult, VA 6/6, routine exam (Wednesday 9:00, 9:20 and 9:40, Angelica).',
        stem: 'Posterior pole photo, then a 24-2 field showing a nasal step in one eye. IOP in the teens.',
        steps: [
            {
                phase: '1. Nasal step',
                type: 'mcq',
                question: '“What is a nasal step defect?”',
                options: [
                    'A nasal defect that stops at the horizontal midline, because fibres don’t cross the temporal raphe; an early glaucoma sign.',
                    'A defect that stops at the vertical midline on the nasal side of the field, from a lesion pressing on the side of the chiasm.',
                    'An enlarged blind spot that steps nasally from fixation, typical of papilloedema and other disc swelling.',
                    'A ring of loss about 20° from fixation, typical of retinitis pigmentosa and other rod–cone dystrophies.'
                ],
                answer: 0,
                why: {
                    1: 'Chiasmal lesions give temporal defects that respect the vertical midline.',
                    2: 'An enlarged blind spot is temporal and centred on the disc.',
                    3: 'That is a ring scotoma.'
                },
                explain: 'Grade it next: MD, and whether the central 10° is involved.'
            },
            {
                phase: '2. Differentials for a nasal step',
                type: 'multi',
                question: '“What are your differentials for a nasal step?” Which can produce it?',
                options: [
                    'Glaucoma',
                    'Optic disc drusen',
                    'Branch retinal artery or vein occlusion',
                    'Ischaemic optic neuropathy',
                    'Chorioretinal scar or retinal lesion along the arcade',
                    'A homonymous lesion in the occipital cortex'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Occipital lesions give homonymous defects respecting the vertical midline in both eyes.' },
                explain: 'Also ask PDS symptoms (blurred vision or haloes after exercise) as a cause of secondary glaucoma.'
            },
            {
                phase: '3. Only 2 mmHg',
                type: 'mcq',
                question: '“They come back and the PGA has only dropped the IOP by 2 mmHg. Add the beta blocker or switch to it?”',
                options: [
                    'Check adherence; a 2 mmHg drop is a non-response, so switch (class or PGA) rather than add, which only adds side effects.',
                    'Add the beta blocker: always keep the first drug and build on it, whatever its effect, since stopping it causes rebound.',
                    'Neither: double the latanoprost to twice daily, which doubles its effect and avoids starting a second drug class.',
                    'Neither: stop all treatment, since a poor response proves that NTG doesn’t respond to IOP lowering in this patient.'
                ],
                answer: 0,
                why: {
                    1: 'Adding is for partial responders who still need more; a non-responder should switch.',
                    2: 'Twice-daily latanoprost lowers IOP less than once daily.',
                    3: 'CNTGS showed IOP lowering slows NTG progression.'
                },
                explain: '“PGA + BB or a combination drop?” Once two drugs are needed, a fixed combination (e.g. latanoprost/timolol) improves adherence and reduces preservative exposure, if the patient suits a beta blocker.'
            },
            {
                phase: '4. SLT and night-time BP',
                type: 'multi',
                question: '“What is the value of SLT in NTG? Why worry about nightly antihypertensives?”',
                options: [
                    'SLT can lower IOP in NTG, but the drop is smaller from a low baseline',
                    'Night-time antihypertensives deepen the natural nocturnal dip in blood pressure',
                    'Low blood pressure with normal IOP lowers ocular perfusion pressure (BP − IOP), a risk for NTG progression',
                    'Ask the GP whether the antihypertensive can be taken in the morning',
                    'SLT is contraindicated whenever the IOP is under 21'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'SLT isn’t contraindicated at low IOP; it just works less.' },
                explain: 'Monday’s and Tuesday’s rooms asked the same thing: perfusion pressure and the time of day the BP tablet is taken.'
            },
            {
                phase: '5. Neuro imaging',
                type: 'multi',
                question: '“What would be your indications for neuroimaging in this case?”',
                options: [
                    'Field defect respecting the vertical midline',
                    'Pallor greater than cupping, or a disc that doesn’t match the field',
                    'Reduced VA or colour vision, or an RAPD out of proportion',
                    'Young age (under 50) with NTG',
                    'Rapid progression despite low IOP',
                    'Neuro symptoms: headache, other cranial nerve signs',
                    'Any patient with a cup-to-disc ratio of 0.6'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                why: { 6: 'A cup-to-disc ratio alone isn’t an indication for imaging.' },
                explain: 'Compressive lesions can cause cupping, especially pituitary tumours and aneurysms.'
            },
            {
                phase: '6. Lesion localisation',
                type: 'match',
                question: '“What lesion gives a homonymous inferior quadrantanopia? What gives a defect in only one eye?” Match the field to the site.',
                pairs: [
                    { label: 'Defect in one eye only', answer: 'Retina or optic nerve (before the chiasm)' },
                    { label: 'Bitemporal hemianopia', answer: 'Optic chiasm (e.g. pituitary adenoma)' },
                    { label: 'Homonymous superior quadrantanopia (“pie in the sky”)', answer: 'Temporal lobe optic radiation (Meyer’s loop)' },
                    { label: 'Homonymous inferior quadrantanopia (“pie on the floor”)', answer: 'Parietal lobe optic radiation' },
                    { label: 'Congruous homonymous hemianopia with macular sparing', answer: 'Occipital cortex (posterior cerebral artery stroke)' }
                ],
                explain: 'Junctional scotoma: a central defect in one eye with a superotemporal defect in the other, from a lesion where the optic nerve meets the chiasm.'
            },
            {
                phase: '7. Progression',
                type: 'viva',
                question: '“They come back and the field has progressed. What do you do? Which fields can mimic glaucoma?”',
                points: [
                    'Confirm with a repeat field (and OCT); check reliability, adherence and the IOP profile',
                    'Escalate: lower target, add or switch drugs, SLT, refer back sooner',
                    'Mimics: optic disc drusen, ischaemic optic neuropathy, BRAO, compressive lesions, tilted discs, chorioretinal scars, lid or lens artefact',
                    'If it doesn’t fit glaucoma: neuro work-up (pupils, colour, MRI)'
                ],
                explain: 'The 9:40 room ended with “What VF defects can mimic glaucomatous defects?”'
            }
        ]
    },
    {
        id: 'r2026-wed-oht-drance',
        category: 'glaucoma',
        title: 'Drance Haemorrhage, IOP 21, CCT 520, Clear Field',
        theme: 'High-Risk OHT: Treat, Target, Switch',
        years: ['2026'],
        patient: '60-year-old man, first eye examination (Wednesday 10:00 and 11:00, Angelica).',
        stem: 'Disc photo: high cup-to-disc ratio, a disc (Drance) haemorrhage, rim thinning, a subtle superior RNFL defect; some peripheral drusen.',
        steps: [
            {
                phase: '1. Causes of disc haemorrhage',
                type: 'multi',
                question: '“What are some causes of a Drance haemorrhage, including systemic ones?”',
                options: [
                    'Glaucoma, especially NTG (a sign of active progression)',
                    'Posterior vitreous detachment',
                    'Hypertension and diabetes (hypertensive or diabetic retinopathy)',
                    'Anticoagulants and antiplatelets (increase bleeding)',
                    'Optic disc swelling: NAION, papilloedema, optic neuritis',
                    'Retinal vein occlusion',
                    'Pigment dispersion syndrome'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                why: { 6: 'PDS isn’t a cause of disc haemorrhage itself.' },
                explain: 'The 11:00 candidate was pushed hard here and gave pallor causes instead: list PVD, vascular disease and anticoagulants as well as glaucoma.'
            },
            {
                phase: '2. Retinal layers',
                type: 'match',
                question: '“What layer are drusen in? Hard exudates?” Match each to its layer.',
                pairs: [
                    { label: 'Drusen', answer: 'Between the RPE basement membrane and Bruch’s membrane' },
                    { label: 'Hard exudates', answer: 'Outer plexiform layer' },
                    { label: 'Flame haemorrhages (including Drance)', answer: 'Nerve fibre layer' },
                    { label: 'Dot and blot haemorrhages', answer: 'Inner nuclear and outer plexiform layers' },
                    { label: 'Cotton wool spots', answer: 'Nerve fibre layer (axoplasmic stasis)' }
                ],
                explain: 'Flame-shaped bleeds follow the nerve fibres; dot and blot bleeds are deeper and round.'
            },
            {
                phase: '3. Results',
                type: 'reveal',
                text: 'IOP 21 OU (GAT), CCT 520 µm OU, open angles, fields clear and reliable. Morning recheck: still 21.'
            },
            {
                phase: '4. Treat?',
                type: 'mcq',
                question: '“Do you treat?”',
                options: [
                    'Consider it: high-risk OHT (disc bleed, large cup, thin CCT, age). OHTS halved conversion; aim about 20% lower with a PGA.',
                    'No: an IOP of 21 is normal, so no one with an IOP under 22 is ever treated, whatever other risk factors they have.',
                    'Yes, but only with SLT, since drops aren’t allowed for ocular hypertension under the OBA scheduled medicines guideline.',
                    'No: wait until the field shows a defect, since OHTS found that treatment made no difference to conversion.'
                ],
                answer: 0,
                why: {
                    1: 'Risk, not a single IOP number, decides; this disc has signs of possible early damage.',
                    2: 'Drops are allowed and are first line for most.',
                    3: 'OHTS showed treatment reduced conversion (about 9.5% to 4.4% at 5 years).'
                },
                explain: 'Ask for red-free photography to see the RNFL defect; it may make this pre-perimetric glaucoma rather than OHT.'
            },
            {
                phase: '5. Six months later',
                type: 'mcq',
                question: '“In 6 months the IOP is 19 (target not met). Would you change latanoprost to another PGA, such as bimatoprost?”',
                options: [
                    'Reasonable: bimatoprost (a prostamide) lowers IOP a little more; or switch class or add a CAI; check adherence first.',
                    'Never: switching within a class can’t lower the IOP any further, because all PGAs act on exactly the same receptor.',
                    'Add travoprost on top of latanoprost, since two PGAs together give double the uveoscleral outflow.',
                    'Stop treatment: a 2 mmHg drop proves he is a non-responder to all IOP-lowering drops, not just this one.'
                ],
                answer: 0,
                why: {
                    1: 'Some patients respond better to another PGA, and bimatoprost acts partly on prostamide receptors.',
                    2: 'Two PGAs together don’t add and can raise IOP.',
                    3: 'A partial response is still a response.'
                },
                explain: 'The 11:00 candidate said no twice. Angelica wanted to hear that a within-class switch is an option and why bimatoprost differs.'
            },
            {
                phase: '6. Surgery',
                type: 'mcq',
                question: '“What about surgery?”',
                options: [
                    'Not for OHT now; SLT is a reasonable alternative or addition (LiGHT); surgery is for progression despite drops and laser.',
                    'Trabeculectomy straight away: it is the most effective treatment, so it is first line for everyone with a raised IOP.',
                    'Cataract surgery straight away, since removing the lens cures ocular hypertension in every patient who has it.',
                    'Never: surgery isn’t used for any form of open-angle glaucoma, only for angle closure and congenital glaucoma.'
                ],
                answer: 0,
                why: {
                    1: 'Trabeculectomy carries real risks and isn’t first line.',
                    2: 'Cataract surgery lowers IOP modestly, mainly in narrow angles.',
                    3: 'Trabeculectomy, tubes and MIGS are used for progressive glaucoma.'
                },
                explain: 'Tell the patient what SLT is: a laser to the trabecular meshwork that improves outflow; repeatable; effect wanes over years.'
            }
        ]
    },
    {
        id: 'r2026-wed-hsv-ointment',
        category: 'cornea',
        title: 'A Dendrite in a 60-Year-Old: Ointment, Toxicity, Then Stroma',
        theme: 'HSV Epithelial Keratitis: Topical Aciclovir',
        years: ['2026'],
        patient: '60-year-old man with discomfort, a red eye and photophobia (Wednesday 11:20 and 1:00, Elizabeth).',
        stem: 'Photo: a branching epithelial lesion with terminal bulbs.',
        steps: [
            {
                phase: '1. HSV vs HZO',
                type: 'match',
                question: '“What’s the difference between HZO and HSV?” Match each feature.',
                pairs: [
                    { label: 'True dendrite, terminal bulbs, stains well', answer: 'HSV' },
                    { label: 'Pseudodendrite: raised, no terminal bulbs, stains weakly', answer: 'HZO' },
                    { label: 'Dermatomal rash, Hutchinson’s sign', answer: 'HZO' },
                    { label: 'Recurrent episodes, cold sores, usually younger', answer: 'HSV' }
                ],
                explain: 'Both reduce corneal sensation.'
            },
            {
                phase: '2. Stains',
                type: 'mcq',
                question: '“What’s the difference between fluorescein and lissamine green?”',
                options: [
                    'Fluorescein pools where epithelium is missing (the ulcer bed); lissamine green stains devitalised cells, like a dendrite’s edges.',
                    'They stain exactly the same things; lissamine green is simply easier to see at the slit lamp because it doesn’t need a cobalt blue filter.',
                    'Fluorescein stains only the conjunctiva and lissamine green only the cornea, so you need both for every red eye.',
                    'Lissamine green is used to measure tear break-up time, and fluorescein to measure the volume of the tear film.'
                ],
                answer: 0,
                why: {
                    1: 'They show different things; the dendrite bed stains with fluorescein and its edges with lissamine green.',
                    2: 'Both can stain cornea and conjunctiva.',
                    3: 'TBUT is measured with fluorescein; tear volume with Schirmer or phenol red thread.'
                },
                explain: 'Lissamine green is seen best with white light and a red-free (red) filter.'
            },
            {
                phase: '3. Corneal sensation',
                type: 'mcq',
                question: '“What’s the corneal sensitivity test?”',
                options: [
                    'Touch the cornea with a cotton wisp or a Cochet-Bonnet aesthesiometer before any anaesthetic; compare the eyes.',
                    'Instil a drop of topical anaesthetic and ask whether the patient can still feel the drop going in.',
                    'Measure the blink rate over a minute while the patient reads, since fewer blinks means less corneal sensation.',
                    'Shine a bright slit-lamp beam into the eye and ask whether it is painful compared with the other eye.'
                ],
                answer: 0,
                why: {
                    1: 'Anaesthetic abolishes sensation, so test before it.',
                    2: 'Blink rate isn’t a sensation test.',
                    3: 'That tests photophobia, not corneal sensation.'
                },
                explain: 'Reduced sensation supports HSV or HZO and predicts neurotrophic problems.'
            },
            {
                phase: '4. Treatment',
                type: 'mcq',
                question: '“If this was HSV epithelial keratitis, what’s your management, and how do you instil the ointment?”',
                options: [
                    'Aciclovir 3% ointment 5×/day until 3 days after healing (1 cm ribbon in the lower fornix), or oral aciclovir. No steroid.',
                    'Aciclovir 3% ointment once a day for 3 days, rubbed directly onto the cornea with a cotton bud to reach the dendrite.',
                    'Prednisolone 1% qid with aciclovir ointment at night, to stop stromal scarring while the antiviral clears the virus.',
                    'Chloramphenicol 0.5% qid for a week, since HSV dendrites are secondarily infected with bacteria in most patients.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Too little and too short, and you don’t rub ointment onto the cornea.',
                    2: 'Steroid is contraindicated with active epithelial HSV.',
                    3: 'An antibiotic doesn’t treat a viral dendrite.'
                },
                explain: 'Gentle debridement of the dendrite can be added. Oral antivirals are as effective and avoid toxicity (useful in children and with poor compliance).'
            },
            {
                phase: '5. Toxicity',
                type: 'multi',
                question: '“What are the side effects of aciclovir ointment? What would you do with corneal toxicity?”',
                options: [
                    'Punctate epithelial keratopathy, stinging, blur',
                    'Follicular conjunctivitis, punctal stenosis with long use',
                    'Toxicity can look like non-healing: stop or reduce the ointment once healed, switch to oral antiviral, lubricate with preservative-free drops',
                    'Systemic toxicity: kidney failure from the ointment in most patients'
                ],
                answers: [0, 1, 2],
                why: { 3: 'Systemic absorption from the eye is negligible.' },
                explain: 'Distinguish toxicity (diffuse SPK, no terminal bulbs) from persistent infection (dendrite still active).'
            },
            {
                phase: '6. Then a stromal infiltrate',
                type: 'mcq',
                question: '“The dendrite has resolved, and now there is a stromal infiltrate.” Most likely, and what do you do?',
                options: [
                    'Immune stromal keratitis: with an intact epithelium, steroid plus prophylactic oral antiviral, with the ophthalmologist.',
                    'Persistent epithelial disease: restart aciclovir 3% ointment five times daily for 14 days and add nothing else to it.',
                    'Acanthamoeba keratitis: start PHMB and propamidine in practice and review the patient the next day.',
                    'Scarring only: no treatment is ever needed for a stromal opacity after HSV, so reassure and discharge.'
                ],
                answer: 0,
                why: {
                    1: 'The epithelium has healed; this is stromal.',
                    2: 'Nothing points to Acanthamoeba.',
                    3: 'Active stromal inflammation needs treatment to limit scarring.'
                },
                explain: 'HEDS: oral aciclovir 400 mg bd for a year halved stromal recurrence in those with a past stromal episode.'
            }
        ]
    },
    {
        id: 'r2026-wed-asymmetric-poag-neuro',
        category: 'neuro',
        title: 'Still Progressing at 9 mmHg After SLT and a Trab',
        theme: 'When Glaucoma Isn’t the Whole Story: Neuro Work-Up',
        years: ['2026'],
        patient: 'Adult with early POAG in the left eye and advanced POAG in the right (Wednesday 11:20 and the afternoon, Angelica; Ereeny’s afternoon room asked the cranial nerve questions).',
        stem: 'Two visual fields: left eye an early nasal step, right eye a dense defect reaching fixation.',
        steps: [
            {
                phase: '1. Treatment by stage',
                type: 'mcq',
                question: '“What’s your treatment if they were early POAG and advanced POAG? Would you just give latanoprost 0.005% nocte to every patient with POAG?”',
                options: [
                    'No: tailor it. Early: a PGA about 25% lower. Advanced: a lower target and early ophthalmology care. Check contraindications.',
                    'Yes: latanoprost nocte is the same for every patient and every stage of glaucoma; only the interval between reviews changes.',
                    'No: early POAG is never treated and is only watched with fields; only advanced disease is given drops.',
                    'No: advanced POAG gets timolol only, because PGAs stop working once the field is badly affected.'
                ],
                answer: 0,
                why: {
                    1: 'Targets and urgency change with stage, and contraindications (uveitis, HSV, pregnancy, cosmetic concerns) change the drug.',
                    2: 'EMGT showed treating early glaucoma halves progression.',
                    3: 'PGAs work at every stage.'
                },
                explain: 'Asymmetric disease: the cosmetic effects of a PGA in one eye only are worth discussing.'
            },
            {
                phase: '2. Progressing at 9 mmHg',
                type: 'reveal',
                text: 'The advanced eye keeps progressing even with pressures of 9 mmHg. SLT and trabeculectomy have both been done.'
            },
            {
                phase: '3. Neuro work-up',
                type: 'multi',
                question: '“Okay, then what neuro work-up would you do? When is a cranial nerve work-up indicated?”',
                options: [
                    'Pupils (RAPD), colour vision (red cap, D-15, HRR), VA',
                    'Fields that respect the vertical midline, or don’t match the disc',
                    'Disc pallor out of proportion to cupping',
                    'Ocular motility, ptosis, facial sensation (CN V) and facial movement (CN VII)',
                    'Neuroimaging (MRI brain and orbits) via the GP or ophthalmologist',
                    'Repeat the trabeculectomy before any neuro tests'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Progression at very low IOP after surgery means look for another cause first.' },
                explain: 'A cranial nerve exam is indicated with diplopia, ptosis, pupil anomalies, facial numbness or weakness, or other neurological symptoms.'
            },
            {
                phase: '4. Optic neuritis discs',
                type: 'mcq',
                question: '“What would you see on the disc in optic neuritis?”',
                options: [
                    'Usually normal (two-thirds are retrobulbar); a third have diffuse swelling (papillitis); pallor follows in weeks.',
                    'Always a cupped disc with a notch, exactly like glaucoma, from the first day the vision is affected.',
                    'Always sectoral swelling with flame haemorrhages at the disc margin, exactly as in NAION in older vasculopathic patients.',
                    'Optic disc drusen that become visible on the disc surface once the inflammation has settled down.'
                ],
                answer: 0,
                why: {
                    1: 'Optic neuritis causes pallor, not glaucomatous cupping, and the disc is often normal acutely.',
                    2: 'Sectoral (altitudinal) swelling with haemorrhages is typical of NAION.',
                    3: 'Drusen aren’t caused by optic neuritis.'
                },
                explain: 'Typical: under 45, female, pain on eye movement, reduced VA and colour, RAPD, recovers over weeks.',
                recall: 'One candidate said “sectoral swelling” and couldn’t add more: that is the NAION description.'
            },
            {
                phase: '5. Other causes',
                type: 'multi',
                question: '“What are the causes of optic neuritis other than multiple sclerosis?”',
                options: [
                    'Neuromyelitis optica spectrum disorder (aquaporin-4 antibodies)',
                    'MOG antibody disease',
                    'Infections: syphilis, TB, Lyme, cat scratch (Bartonella), herpes viruses',
                    'Sarcoidosis, lupus and other autoimmune disease',
                    'Post-viral or post-vaccination',
                    'Low ocular perfusion pressure',
                    'Mitochondrial inheritance (LHON)'
                ],
                answers: [0, 1, 2, 3, 4],
                why: {
                    5: 'Low perfusion causes ischaemic optic neuropathy, not optic neuritis.',
                    6: 'LHON is a hereditary optic neuropathy, not inflammatory optic neuritis.'
                },
                explain: 'The candidate gave genetic, perfusion, mitochondrial and vascular causes: all non-inflammatory optic neuropathies. Optic neuritis means inflammation: demyelinating, infectious or autoimmune.'
            },
            {
                phase: '6. CN III palsy',
                type: 'mcq',
                question: '“Say it’s a CN III palsy. What else are you looking for?”',
                options: [
                    'Pupil involvement (dilated, poorly reactive): a posterior communicating artery aneurysm until proven otherwise; emergency imaging.',
                    'Whether the patient can abduct the eye, since loss of abduction is the main sign of a CN III palsy.',
                    'Whether there is proptosis and lid retraction, since nearly every CN III palsy in adults is caused by thyroid eye disease; refer routinely.',
                    'Nothing more: send a routine referral and recheck the motility in 3 months to see if it has recovered.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Abduction is CN VI (lateral rectus); CN III palsy leaves abduction intact.',
                    2: 'Thyroid eye disease is a restrictive myopathy, not a nerve palsy.',
                    3: 'A new CN III palsy needs urgent assessment.'
                },
                explain: 'CN III: ptosis, eye down and out, a dilated pupil if involved. Also ask about GCA symptoms in older patients.'
            }
        ]
    },
    {
        id: 'r2026-wed-vkc-shield',
        category: 'allergy',
        title: 'An 11-Year-Old on Olopatadine With a Shield Ulcer',
        theme: 'VKC With a Shield Ulcer',
        years: ['2026'],
        patient: '11-year-old boy with photophobia, red eye and itch; not a lens wearer; already on olopatadine (Wednesday 1:20 and 1:40, Ereeny).',
        stem: 'The examiner asks for differentials from symptoms, then shows a large shield ulcer in the upper cornea.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: '“List your differentials” (11-year-old boy, photophobia, red, itchy).',
                options: [
                    'Vernal keratoconjunctivitis',
                    'Atopic keratoconjunctivitis',
                    'Seasonal or perennial allergic conjunctivitis',
                    'Adenoviral keratoconjunctivitis',
                    'Microbial keratitis',
                    'Retinitis pigmentosa'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'RP causes night blindness and field loss, not a red itchy eye.' },
                explain: 'VKC: young boys, warm climates, atopy; giant cobblestone papillae on the upper tarsus or limbal Horner-Trantas dots; stringy mucus.'
            },
            {
                phase: '2. Shield ulcer',
                type: 'mcq',
                question: '“What causes a shield ulcer?”',
                options: [
                    'Eosinophil products (major basic protein) and giant papillae damage the epithelium; a mucus–fibrin plaque stops healing.',
                    'Bacterial infection spreading from the lid margins, usually Staphylococcus aureus, invading the stroma under the papillae.',
                    'Exposure from incomplete lid closure during sleep, which dries the upper cornea every night.',
                    'HSV reactivation triggered by the olopatadine antihistamine drops he has been using every day for the itch.'
                ],
                answer: 0,
                why: {
                    1: 'Shield ulcers are sterile, though they can become infected.',
                    2: 'They are upper corneal, under the papillae, not an exposure pattern.',
                    3: 'Olopatadine doesn’t reactivate HSV.'
                },
                explain: 'Cameron grading: 1 clear base (heals well), 2 translucent inflammatory debris, 3 elevated opaque plaque (needs debridement).'
            },
            {
                phase: '3. Complications',
                type: 'multi',
                question: '“What complications would you expect?”',
                options: [
                    'Plaque formation and delayed healing',
                    'Scarring on the visual axis, amblyopia in a child',
                    'Secondary microbial keratitis',
                    'Keratoconus (eye rubbing)',
                    'Steroid-induced glaucoma and cataract',
                    'Limbal stem cell deficiency in severe limbal disease',
                    'Retinal detachment'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                why: { 6: 'VKC isn’t linked to retinal detachment.' },
                explain: 'Amblyopia matters in an 11-year-old: refraction and VA monitoring.'
            },
            {
                phase: '4. Next',
                type: 'mcq',
                question: '“What do you want to do next?” (large ulcer on the visual axis)',
                options: [
                    'Refer (over grade 1, on the axis): steroid with antibiotic cover, ciclosporin or tacrolimus, debridement of any plaque.',
                    'Continue olopatadine alone and review in 3 months, since shield ulcers heal once the allergy season ends.',
                    'Bandage contact lens and lubricants only, since topical steroids are never used in children with allergic eye disease.',
                    'Oral antihistamines alone, since topical drops can’t reach the upper cornea under the lid and the papillae.'
                ],
                answer: 0,
                why: {
                    1: 'An antihistamine alone won’t heal a shield ulcer.',
                    2: 'Steroids are used in children with monitoring, and a BCL alone doesn’t treat the cause.',
                    3: 'Topical treatment reaches the cornea; oral antihistamines help little in VKC.'
                },
                explain: 'Cool compresses, avoid rubbing, sunglasses and hat. Allergy referral and treating atopy also help.'
            },
            {
                phase: '5. Steroid IOP rise',
                type: 'mcq',
                question: '“What would you do if there was a steroid-related IOP increase?”',
                options: [
                    'Switch to a softer steroid (FML, loteprednol), lean on ciclosporin or tacrolimus, add timolol or a CAI if needed.',
                    'Stop all treatment straight away, ulcer or not, since a steroid-induced IOP rise is never reversible in children.',
                    'Add pilocarpine 2% qid, which is the drug of choice for a steroid response in children and young adults.',
                    'Increase the prednisolone, since a rise in IOP means the inflammation in the eye is not yet controlled.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Stopping abruptly lets the VKC flare; most steroid rises reverse when the steroid is reduced.',
                    2: 'Pilocarpine isn’t used for steroid response.',
                    3: 'More steroid raises the IOP further.'
                },
                explain: 'Children are more likely to be steroid responders. Brimonidine can cause CNS depression in small children (contraindicated under 2).'
            },
            {
                phase: '6. AKC',
                type: 'match',
                question: 'The 1:40 room also asked about AKC. Match each feature to VKC or AKC.',
                pairs: [
                    { label: 'Young boys, seasonal, upper tarsal giant papillae', answer: 'VKC' },
                    { label: 'Adults with atopic dermatitis, perennial, lower tarsus, lid eczema', answer: 'AKC' },
                    { label: 'Usually improves after puberty', answer: 'VKC' },
                    { label: 'Fornix shortening, symblepharon, HSV keratitis risk', answer: 'AKC' }
                ],
                explain: 'AKC: treat the lids (with a dermatologist), topical steroids short term, tacrolimus or ciclosporin, oral antihistamines for the itch.'
            }
        ]
    },
    {
        id: 'r2026-wed-cn3',
        category: 'neuro',
        title: 'Diplopia, Exotropia, Hypotropia and Ptosis',
        theme: 'CN III Palsy and Pathway Localisation',
        years: ['2026'],
        patient: '60-year-old man with diplopia (Wednesday 3:00, a third case after MK and POAG; the 2:40 room asked “what pathway lesion causes this field?”).',
        stem: 'Right exotropia and hypotropia with ptosis.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: '“What are your differentials, and what tests help you tell them apart?”',
                options: [
                    'Microvascular (ischaemic) CN III palsy: diabetes, hypertension; usually pupil-sparing, painful',
                    'Compressive: posterior communicating artery aneurysm (pupil involved, headache)',
                    'Giant cell arteritis (over 50): headache, jaw claudication, scalp tenderness; ESR, CRP',
                    'Myasthenia gravis: variable ptosis and diplopia, fatigues, pupil never involved',
                    'Thyroid eye disease (restrictive, proptosis, lid retraction)',
                    'Optic neuritis'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Optic neuritis affects vision, not eye movements.' },
                explain: 'Tests: pupils in light and dark, motility in all gazes, ptosis and fatigability, other cranial nerves (IV, VI, V), BP and glucose, GCA bloods.'
            },
            {
                phase: '2. Management',
                type: 'mcq',
                question: '“What is your management?”',
                options: [
                    'Same-day emergency or ophthalmology referral for urgent imaging (CT or MR angiography), above all if the pupil is involved.',
                    'Prisms and review in 3 months, since most CN III palsies recover on their own and imaging isn’t needed at the first visit.',
                    'Patch one eye for the diplopia and refer to the GP routinely for blood pressure and blood sugar checks.',
                    'Start oral prednisolone for the nerve inflammation and review in a week to see whether the ptosis has improved.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'An aneurysm can rupture: imaging can’t wait 3 months.',
                    2: 'A patch helps symptoms, but a new CN III palsy needs urgent assessment.',
                    3: 'Oral steroids aren’t started by the optometrist and don’t treat an aneurysm.'
                },
                explain: 'Even a pupil-sparing palsy in a vasculopath needs prompt review; many centres image all new CN III palsies.'
            },
            {
                phase: '3. RAPD',
                type: 'mcq',
                question: '“You checked pupils and there was no RAPD. Does that make the prognosis better?”',
                options: [
                    'No: an RAPD tests the afferent pathway, so it says nothing about CN III; what matters is efferent pupil involvement.',
                    'Yes: having no RAPD proves the palsy is microvascular and that it will recover by itself within about 3 months.',
                    'Yes: no RAPD rules out an aneurysm, since an aneurysm always presses on the optic nerve as well.',
                    'No: an RAPD is always present in a CN III palsy, so its absence means the test was done wrongly.'
                ],
                answer: 0,
                why: {
                    1: 'An RAPD can’t tell microvascular from compressive CN III palsy.',
                    2: 'Aneurysms compress the efferent pupil fibres, which don’t cause an RAPD.',
                    3: 'CN III palsy doesn’t cause an RAPD.'
                },
                explain: 'A trick question: separate afferent (RAPD) from efferent (anisocoria, pupil involvement).'
            },
            {
                phase: '4. Field localisation',
                type: 'match',
                question: '“What visual pathway lesion causes this field defect?” Match each.',
                pairs: [
                    { label: 'Central scotoma in one eye', answer: 'Optic nerve or macula' },
                    { label: 'Bitemporal hemianopia', answer: 'Chiasm' },
                    { label: 'Incongruous homonymous hemianopia', answer: 'Optic tract' },
                    { label: 'Left homonymous superior quadrantanopia', answer: 'Right temporal lobe (Meyer’s loop)' },
                    { label: 'Congruous homonymous hemianopia, macula spared', answer: 'Occipital cortex' }
                ],
                explain: 'A new homonymous defect means a stroke or tumour: same-day referral (emergency if acute).'
            }
        ]
    },
    // ---- Thursday 26 November. Morning: Rebecca and Nicole Carnt. Afternoon: Sophia and Lily.
    {
        id: 'r2026-thu-hzo',
        category: 'cornea',
        title: 'Weakly Staining Dendrites, Then the Face',
        theme: 'HZO With Anterior Chamber Reaction',
        years: ['2026'],
        patient: 'Adult with a sore, irritated eye (Thursday 9:00, 9:40 and 11:20, Nicole Carnt).',
        stem: 'Photo of the central cornea: raised, weakly staining branching lesions without terminal bulbs.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: '“What else could it be? Could it be something other than infection?”',
                options: [
                    'HZO pseudodendrites',
                    'HSV epithelial keratitis',
                    'Acanthamoeba (early pseudodendrites)',
                    'Healing abrasion or foreign body (look under the lids, evert)',
                    'Toxic or contact lens epitheliopathy',
                    'Fuchs endothelial dystrophy'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Fuchs is an endothelial dystrophy with guttae and oedema, not branching epithelial lesions.' },
                explain: '“Step back and look at the lids and face.” The 11:20 examiner also prompted contact dermatitis (“changed their make-up?”) before the rash.'
            },
            {
                phase: '2. The face',
                type: 'reveal',
                text: 'Upper lid swelling with vesicles; a vesicular rash on the forehead that stops at the midline, and on the side and tip of the nose.'
            },
            {
                phase: '3. Hutchinson’s sign',
                type: 'mcq',
                question: '“The rash is on the forehead and the nose. Does that signify anything?”',
                options: [
                    'Hutchinson’s sign: vesicles on the nose tip or side (nasociliary branch of V1), raising the risk of eye involvement.',
                    'Ramsay Hunt syndrome: a facial nerve palsy with vesicles in the ear canal, from zoster of the geniculate ganglion.',
                    'It means the rash is HSV rather than zoster, since zoster never reaches the nose in the V1 distribution.',
                    'It means the infection has spread from V1 to V2, so the eye itself is now safe from involvement.'
                ],
                answer: 0,
                why: {
                    1: 'Ramsay Hunt is zoster of the geniculate ganglion (CN VII).',
                    2: 'The nasociliary nerve is a branch of V1; zoster there is the classic sign.',
                    3: 'The nose tip is V1 (nasociliary).'
                },
                explain: 'Test corneal sensation in both eyes, dilate (vitritis, retinitis, acute retinal necrosis), and check IOP.'
            },
            {
                phase: '4. Urgency and antiviral',
                type: 'mcq',
                question: '“How would you manage this? Why so quickly? What dose?”',
                options: [
                    'Oral antiviral within 72 h of the rash: valaciclovir 1 g tds for 7 days (or famciclovir, or aciclovir 800 mg 5×/day).',
                    'Topical aciclovir 3% ointment five times daily alone for 14 days, since oral antivirals aren’t needed for ocular HZO.',
                    'Valaciclovir 500 mg daily for a year as prophylaxis, started whenever the patient next attends the practice.',
                    'Oral prednisolone alone for two weeks, since preventing post-herpetic neuralgia is the main aim of treatment.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Topical aciclovir doesn’t treat HZO; oral antivirals reduce ocular complications.',
                    2: 'That is HSV prophylaxis; HZO needs treatment doses now.',
                    3: 'Oral steroids alone don’t treat the virus.'
                },
                explain: 'Early treatment shortens viral shedding and reduces keratitis, uveitis and possibly post-herpetic neuralgia. Rural or Broken Hill: the GP can prescribe.',
                recall: 'One candidate guessed 500 mg tds; the examiner wasn’t bothered, but valaciclovir 1 g tds is the number to know.'
            },
            {
                phase: '5. AC cells',
                type: 'mcq',
                question: '“There are cells in the AC, 2+. How many cells? Would you or the ophthalmologist give a steroid?”',
                options: [
                    '16–25 cells. Yes: HZO uveitis needs a topical steroid (pred 1%, qid or more, slow taper) with the oral antiviral.',
                    '6–15 cells. No: steroids are contraindicated in any herpes infection of the eye, however much inflammation there is.',
                    '26–50 cells. No steroid until the skin rash has completely healed, which usually takes about 6 weeks.',
                    '1–5 cells. A cycloplegic alone is enough, since steroids prolong zoster and make it spread to the cornea.'
                ],
                answer: 0,
                why: {
                    1: '2+ is 16–25, and with antiviral cover a steroid is used for VZV uveitis.',
                    2: '26–50 is 3+, and waiting 6 weeks lets uveitis cause synechiae and raised IOP.',
                    3: '1–5 is 0.5+, and steroids are part of standard HZO uveitis care.'
                },
                explain: 'The examiner said “it should be more than that” to a qid answer for this inflammation, and asked how you’d judge improvement: a 2-step fall on the SUN scale. Zoster uveitis needs a very slow taper (recurs).',
                recall: 'The 9:40 candidate said the ophthalmologist wouldn’t give a steroid with cells; the examiner wasn’t happy. With antiviral cover and once the epithelium is intact, yes.'
            },
            {
                phase: '6. Topical aciclovir?',
                type: 'mcq',
                question: '“Would you also give topical aciclovir?”',
                options: [
                    'Not routinely: pseudodendrites don’t respond to topical aciclovir; the oral antiviral treats the virus.',
                    'Yes, always: topical aciclovir is the main treatment for HZO pseudodendrites, ahead of oral antivirals.',
                    'Yes, and stop the oral antiviral, since you shouldn’t use two antivirals at the same time in one eye.',
                    'Yes, but only once the rash has healed, as a prophylactic course to stop the dendrites coming back.'
                ],
                answer: 0,
                why: {
                    1: 'Topical aciclovir has little role in HZO.',
                    2: 'The oral antiviral is essential.',
                    3: 'Timing isn’t the issue; it isn’t needed.'
                },
                explain: 'Lubricate, treat secondary bacterial infection of the skin if needed, analgesia, and watch for neurotrophic keratitis later.'
            }
        ]
    },
    {
        id: 'r2026-thu-pds',
        category: 'glaucoma',
        title: 'Mid-Peripheral TIDs: Monitor, Then Treat, Then Who Manages It',
        theme: 'Pigment Dispersion: Diurnal IOP, SLT and Co-Management',
        years: ['2026'],
        patient: 'Young adult told they have “pigment in the eye” (Thursday 9:00 and 9:40, Rebecca; 1:40, Sophia; Wednesday afternoon, Rebecca).',
        stem: 'Photo: mid-peripheral, spoke-like iris transillumination defects (inferior in one eye, all quadrants in the other).',
        steps: [
            {
                phase: '1. PDS vs PXF',
                type: 'match',
                question: '“What differentiates PDS from PXF?” Match each feature.',
                pairs: [
                    { label: 'Mid-peripheral spoke TIDs, Krukenberg spindle', answer: 'PDS' },
                    { label: 'Uniform, dense TM pigment; concave iris', answer: 'PDS' },
                    { label: 'Patchy TM pigment, Sampaolesi line, flaky material on the lens', answer: 'PXF' },
                    { label: 'Young myopic adults (men more likely to get glaucoma)', answer: 'PDS' },
                    { label: 'Older adults, weak zonules, peripupillary TIDs', answer: 'PXF' }
                ],
                explain: 'Both can have a Sampaolesi line. Also ask about haloes or blur after exercise (pigment release).'
            },
            {
                phase: '2. Normal fields and OCT',
                type: 'mcq',
                question: 'IOP 20, fields and OCT normal. “What do you do? Why do the field and OCT at all?”',
                options: [
                    'PDS without glaucoma (no structure–function loss): baseline field and OCT; review in months, then 6–12 monthly.',
                    'Start a PGA today: PDS always becomes pigmentary glaucoma in time, so treating it now prevents the glaucoma.',
                    'Discharge to routine 2-yearly eye tests, since pigment dispersion is harmless without symptoms.',
                    'Refer for SLT straight away, since PDS responds to laser better than any other open-angle condition.'
                ],
                answer: 0,
                why: {
                    1: 'Only some (about 10–15% at 15 years) convert to glaucoma; treat raised IOP or damage, not the diagnosis alone.',
                    2: 'PDS needs regular monitoring; IOP can spike.',
                    3: 'SLT isn’t indicated without raised IOP or damage, and pigmented angles need lower energy.'
                },
                explain: 'One candidate said review in 1–3 months; the examiner called that a big gap, and the candidate settled on 1 month, then 3, then 6-monthly.'
            },
            {
                phase: '3. Diurnal IOP',
                type: 'mcq',
                question: '“How would you check diurnal variation? What if they’re too busy?”',
                options: [
                    'Phasing (IOP every 2 hours); if too busy, a water drinking test: about 1 L in 5 min, IOP every 15 min for 45–60 min.',
                    'One IOP reading at a random time is enough, since diurnal variation doesn’t occur in pigment dispersion.',
                    'An exercise test only: no other method can show IOP fluctuation, so the patient must jog for 10 minutes before each reading.',
                    'IOP lying down for a week at home with a home tonometer, which every optometrist supplies to patients.'
                ],
                answer: 0,
                why: {
                    1: 'IOP fluctuates in everyone; PDS can spike more.',
                    2: 'Exercise testing is possible but isn’t the only method.',
                    3: 'Home tonometry exists but isn’t standard.'
                },
                explain: 'Monday’s 10:20 and Thursday’s 1:40 candidates both described the water drinking test.'
            },
            {
                phase: '4. Now a nasal step',
                type: 'mcq',
                question: 'Later: IOP 28, superior nasal step in the right eye, left clear. “Where would you see the loss on the disc, and what do you do?”',
                options: [
                    'Inferotemporal rim (opposite the superior field). Latanoprost 0.005% nocte and refer within the month.',
                    'Superonasal rim; observe for a year before treating, since pigmentary glaucoma always progresses slowly.',
                    'Superotemporal rim; pilocarpine 2% qid as the first drug, since it flattens the concave iris.',
                    'Inferonasal rim; timolol 0.5% bd only, since PGAs worsen pigment release from the iris.'
                ],
                answer: 0,
                why: {
                    1: 'A superior field defect matches inferior rim loss, and PDG progresses fast enough to treat.',
                    2: 'Pilocarpine can reduce iris–zonule contact but causes myopic shift and blur in young myopes and raises RD risk; not first line.',
                    3: 'PGAs are fine in PDS and first line.'
                },
                explain: 'Contraindications and precautions to latanoprost: active uveitis, past HSV keratitis, aphakia or a ruptured posterior capsule (CMO), pregnancy.'
            },
            {
                phase: '5. 28 to 24',
                type: 'multi',
                question: '“It went from 28 to 24, short of target. What do you do?”',
                options: [
                    'Check adherence and drop technique',
                    'Switch class (e.g. timolol 0.5% in the morning if no contraindication) or add a second drug; consider a fixed combination',
                    'Escalate the ophthalmologist’s involvement; SLT',
                    'Consider diurnal variation (spikes with exercise)',
                    'Stop treatment: PDS burns out, so pressure lowering is never needed'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'PDS can regress with age, but a damaged nerve with IOP 24 needs treatment.' },
                explain: 'Timolol 0.5% bd, or Timoptol XE (gel) once daily in the morning; one Thursday candidate said night and was corrected.'
            },
            {
                phase: '6. SLT in PDS',
                type: 'mcq',
                question: '“What do you know about SLT? Is it as effective here?”',
                options: [
                    'It acts on pigmented TM cells; pigmented angles need lower energy (more is absorbed) and spike more after laser.',
                    'SLT doesn’t work in pigmented angles, because the laser needs a pale meshwork to reflect the energy from.',
                    'SLT in PDS uses higher energy than in POAG, because the pigment blocks the laser from reaching the meshwork.',
                    'SLT is contraindicated in anyone under 40, so it isn’t an option for most patients with pigment dispersion.'
                ],
                answer: 0,
                why: {
                    1: 'Pigment absorbs the laser; that’s how SLT works.',
                    2: 'Lower energy, not higher, because pigment absorbs more.',
                    3: 'There is no such age limit.'
                },
                explain: 'Pressure checks an hour after SLT matter more in pigmented angles.'
            },
            {
                phase: '7. Who manages it',
                type: 'mcq',
                question: '“Would you co-manage? What if the patient were monocular or amblyopic? What if they had cataract surgery 10 years ago?”',
                options: [
                    'RANZCO allows PDS and PXF in co-care unless advanced; monocular patients go to the ophthalmologist. A PGA is fine if pseudophakic.',
                    'Optometrists can never co-manage any secondary glaucoma, and being monocular makes no difference to who manages it.',
                    'A pseudophakic eye can never have a PGA, so anyone who has had cataract surgery at any time must use timolol.',
                    'Monocular patients should be managed by an optometrist only, so that they don’t have to travel far to protect their only good eye.'
                ],
                answer: 0,
                why: {
                    1: 'RANZCO’s guideline specifically allows PXF and PDS in collaborative care.',
                    2: 'Pseudophakia with an intact capsule isn’t a contraindication.',
                    3: 'Monocular patients are excluded from collaborative care.'
                },
                explain: 'Thursday’s 1:40 candidate switched to timolol for a pseudophakic patient and thought that was wrong; the examiner then asked about surgery 10 years ago, which is low risk.'
            }
        ]
    },
    {
        id: 'r2026-thu-angle-recession',
        category: 'glaucoma',
        title: 'IOP 28 and 20, and a Car Accident Three Years Ago',
        theme: 'Angle Recession Glaucoma',
        years: ['2026'],
        patient: '25–40-year-old man, plano, routine exam; airbags went off in a car accident 2–3 years ago with a hospital stay (Thursday 9:20, 11:00 and 11:20, Rebecca).',
        stem: 'IOP R 28, L 20 mmHg. Some pigment on the lens and endothelium. VA 6/6.',
        steps: [
            {
                phase: '1. History',
                type: 'viva',
                question: '“What do you want to know?”',
                points: [
                    'Symptoms; ocular history: trauma (blunt injury, hyphaema), surgery, uveitis',
                    'Steroid use by any route',
                    'Family history of glaucoma',
                    'Medical history and medicines (before choosing a drop): asthma, heart',
                    'Lifestyle: sport, occupation (risk of further injury)'
                ],
                explain: 'The candidates who asked about systemic history were told about the car accident; one asked whether the eye was involved: “the airbags went off and he was in hospital”.'
            },
            {
                phase: '2. Gonioscopy',
                type: 'mcq',
                question: 'Gonioscopy: right eye has a deep, widened ciliary body band in 2 quadrants; left normal. CCT 550. Diagnosis?',
                options: [
                    'Angle recession (right) with raised IOP: a tear between the longitudinal and circular ciliary muscle from blunt trauma.',
                    'Pigment dispersion syndrome: the widened band is from pigment build-up in the angle, and the car accident is unrelated.',
                    'Iridodialysis: the iris root has torn away from the ciliary body, leaving a dark second pupil at the root.',
                    'Cyclodialysis cleft: the ciliary body is detached from the scleral spur, which raises the IOP in that eye.'
                ],
                answer: 0,
                why: {
                    1: 'PDS is bilateral with a uniformly dense TM and spoke TIDs; here the pigment wasn’t in a vertical spindle and the angle is torn.',
                    2: 'Iridodialysis is a different injury (iris root disinsertion).',
                    3: 'A cyclodialysis cleft causes low IOP (hypotony), not high.'
                },
                explain: 'Compare both eyes on gonioscopy: an asymmetric wide band, a torn or absent iris processes, a whiter scleral spur.'
            },
            {
                phase: '3. Normal so far',
                type: 'mcq',
                question: 'Discs, fields and OCT are all normal. “What is your diagnosis and plan?”',
                options: [
                    'Angle recession with OHT (no glaucoma yet): monitor closely then at least yearly for life; consider treating 28.',
                    'Angle recession glaucoma: start two drops today and refer for trabeculectomy before damage appears.',
                    'No disease: discharge him, since angle recession only ever causes glaucoma in the first year after the injury.',
                    'Traumatic cataract with secondary glaucoma: refer for cataract surgery, which will normalise the IOP.'
                ],
                answer: 0,
                why: {
                    1: 'Without nerve damage it isn’t glaucoma yet; it is raised IOP.',
                    2: 'Glaucoma can develop years or decades later; lifelong review.',
                    3: 'No cataract was described.'
                },
                explain: 'Glaucoma develops in about 6–9% within 10 years; higher with more than 180° recessed. The fellow eye also has a raised lifetime risk of POAG.'
            },
            {
                phase: '4. Damage appears',
                type: 'mcq',
                question: 'Now a repeatable field defect with matching disc damage. “What is your target, which drug, and its mechanism?”',
                options: [
                    'Latanoprost 0.005% nocte: increases uveoscleral outflow, bypassing the damaged meshwork; aim 25–30% lower; refer.',
                    'Pilocarpine 2% qid: it opens the trabecular meshwork by contracting the ciliary muscle, so it is first line here.',
                    'Timolol 0.5% bd, because it increases trabecular outflow, which is exactly the route the trauma damaged.',
                    'No drops: angle recession glaucoma only responds to surgery, so refer for a trabeculectomy straight away.'
                ],
                answer: 0,
                why: {
                    1: 'Pilocarpine works via the trabecular route (damaged here) and can paradoxically raise IOP by reducing uveoscleral outflow.',
                    2: 'Timolol reduces aqueous production; it doesn’t increase outflow.',
                    3: 'Drops are tried first.'
                },
                explain: 'Tell the patient about one-eye side effects (lash growth, darker iris and lids, fat loss) and offer a beta blocker if that worries him (no asthma, heart block).'
            },
            {
                phase: '5. Who manages it',
                type: 'mcq',
                question: '“Do you manage this yourself? He lives in Broken Hill and doesn’t want to go.”',
                options: [
                    'RANZCO: trauma with established glaucoma is for the ophthalmologist; explain, offer telehealth, treat meanwhile.',
                    'Manage it yourself indefinitely, since the patient’s wish not to travel overrides the RANZCO referral guidelines.',
                    'Discharge him from the practice, since you can’t treat a patient who won’t see an ophthalmologist.',
                    'Prescribe the drops and review him only once a year by phone, so he doesn’t have to travel at all.'
                ],
                answer: 0,
                why: {
                    1: 'You can’t opt out of referral because it is inconvenient; you explain, document and find another route.',
                    2: 'Abandoning care isn’t appropriate.',
                    3: 'Remote review without measurements isn’t adequate.'
                },
                explain: 'The 11:00 candidate gave timolol to the right eye and reviewed at a week, worried by the IOP; with no damage and a 3-year stable history, that was more than needed.'
            },
            {
                phase: '6. Review and prognosis',
                type: 'viva',
                question: '“The IOP is 24 at review. What now? And if he asks whether his glaucoma is good or bad, what do you say?”',
                points: [
                    'Check adherence; switch or add (e.g. timolol if no contraindication, or a CAI); escalate to the ophthalmologist',
                    'SLT tends to work less in recessed angles',
                    'Surgery (trabeculectomy with antimetabolite, tube) if not controlled',
                    'Prognosis: worse than POAG on average: harder to control, often needs surgery, and the other eye is at risk too',
                    'Protective eyewear for sport'
                ],
                explain: 'The 9:20 candidate didn’t know the prognosis: it is worse.'
            }
        ]
    },
    {
        id: 'r2026-thu-adeno-membrane',
        category: 'conj',
        title: 'A White Line on the Upper Tarsus, the Whole Family Has It',
        theme: 'Adenoviral Conjunctivitis: Pseudomembrane, Then SEIs',
        years: ['2026'],
        patient: 'Adult with a red, itchy, uncomfortable eye; the whole family has symptoms (Thursday 10:00, 11:00 and 12:00, Nicole Carnt).',
        stem: 'Photo: hyperaemic everted upper lid with a whitish film across the tarsal conjunctiva.',
        steps: [
            {
                phase: '1. Membrane',
                type: 'mcq',
                question: '“What is it, and how is a pseudomembrane different from a true membrane?”',
                options: [
                    'A pseudomembrane is fibrin and cells on the surface that peels without bleeding; a true membrane bleeds and can scar.',
                    'They are the same thing; “pseudo” only means that the membrane has formed in a young child rather than in an adult.',
                    'A true membrane peels off easily without bleeding, and a pseudomembrane bleeds when peeled and scars.',
                    'A pseudomembrane is a scar left by an old infection, and a true membrane is a sign of active infection.'
                ],
                answer: 0,
                why: {
                    1: 'They differ in attachment and bleeding.',
                    2: 'This is the wrong way round.',
                    3: 'Both form in active inflammation; scarring can follow a true membrane.'
                },
                explain: 'Causes: adenovirus (EKC), Streptococcus, gonococcus, diphtheria (true), Stevens-Johnson syndrome.',
                recall: 'The 10:00 candidate first called it scarring; Nicole prompted with the symptoms.'
            },
            {
                phase: '2. Remove it',
                type: 'mcq',
                question: '“How would you remove it?”',
                options: [
                    'Topical anaesthetic, then peel with fine forceps or a moist cotton bud; less discomfort and scarring.',
                    'Phenylephrine 2.5% drops to shrink the membrane, then leave it to dissolve over the next week.',
                    'A scalpel blade to excise it together with the underlying conjunctiva, under topical anaesthetic.',
                    'It should never be removed, since the membrane protects the cornea while the virus clears.'
                ],
                answer: 0,
                why: {
                    1: 'Phenylephrine is a vasoconstrictor and doesn’t dissolve a membrane.',
                    2: 'You peel it, not excise the conjunctiva.',
                    3: 'Removal improves comfort and reduces scarring; it may need repeating.'
                },
                explain: 'The examiner also asked what the anaesthetic does besides relieve pain: it reduces reflex blinking and tearing so you can work, and loosens surface cells. The candidate didn’t know; a reasonable answer is enough.'
            },
            {
                phase: '3. Management',
                type: 'multi',
                question: '“Say it’s viral conjunctivitis. What is your treatment?”',
                options: [
                    'Supportive: cold compresses, preservative-free lubricants, artificial tears',
                    'Infection control: hand washing, separate towels, time off work or school while the eye is red and weeping (up to 2 weeks)',
                    'Disinfect equipment and surfaces (adenovirus resists alcohol: use disposable tips and appropriate disinfectant, e.g. dilute bleach)',
                    'Review in 1–2 weeks, or sooner if vision drops',
                    'Chloramphenicol qid to treat the virus'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Antibiotics don’t treat a virus and are only for proven secondary bacterial infection.' },
                explain: 'The 11:00 candidate said 70% alcohol for equipment: adenovirus is non-enveloped and is relatively resistant to alcohol wipes, so this is worth correcting. PCR swab (or point-of-care test) confirms adenovirus.'
            },
            {
                phase: '4. SEIs',
                type: 'reveal',
                text: 'Back in 1–2 weeks: the conjunctivitis has settled, but there are 3–4 nummular subepithelial infiltrates centrally and the patient is bothered by glare and blur.'
            },
            {
                phase: '5. Treating SEIs',
                type: 'mcq',
                question: '“What would you do? The patient really wants something done. Would you consider a loading dose?”',
                options: [
                    'If vision or glare is a problem: FML 0.1% qid with no loading dose, tapered slowly over weeks (SEIs rebound); check IOP.',
                    'Prednisolone 1% every 15 minutes for 6 hours, then hourly while awake, exactly as for acute anterior uveitis with a hypopyon.',
                    'Oral aciclovir 400 mg five times daily for 10 days, which clears adenovirus and the infiltrates with it.',
                    'A fast steroid taper over 6 days and then stop, since SEIs never come back once they have been treated.'
                ],
                answer: 0,
                why: {
                    1: 'There is no anterior chamber inflammation to need intensive dosing.',
                    2: 'Aciclovir doesn’t treat adenovirus.',
                    3: 'SEIs often recur when steroids stop quickly.'
                },
                explain: 'Without treatment SEIs fade over weeks to months. The 11:00 candidate used a 6-day taper and they resolved; a slower taper avoids rebound. Ciclosporin is an option for steroid-dependent SEIs.'
            },
            {
                phase: '6. Patient advice',
                type: 'viva',
                question: '“What would you advise the patient about the steroid?”',
                points: [
                    'Side effects: raised IOP (check at review), cataract with long-term use, HSV reactivation, infection',
                    'In 2 weeks, cataract isn’t expected, but don’t continue without review',
                    'Don’t stop suddenly (rebound); finish the taper',
                    'Return if pain, worse vision or a new red eye'
                ],
                explain: 'The 12:00 candidate gave Pred Forte qid for 2 weeks: reasonable if FML isn’t enough; stress the review.'
            }
        ]
    },
    {
        id: 'r2026-thu-established-poag',
        category: 'glaucoma',
        title: 'Already on Latanoprost, No Old Records, a Higher IOP in the Untreated Eye',
        theme: 'Established POAG and Collaborative Care',
        years: ['2026'],
        patient: '52-year-old man new to your practice, treated elsewhere for 3 years; brought scans from 6 months ago (Thursday 10:00 and 10:20, Rebecca; Wednesday 1:00, Rebecca, asked about a patient in Broken Hill).',
        stem: 'Fields: right eye a superior arcuate reaching the central 10°, left clear; both reliable. OCT: inferior RNFL and GCL thinning in both eyes, with a GCL raphe sign. No change since the scans from 6 months ago.',
        steps: [
            {
                phase: '1. Differentials',
                type: 'multi',
                question: '“Take your time. What are your differentials?”',
                options: [
                    'POAG (structure–function concordance, horizontal raphe on the GCL map)',
                    'NTG, depending on untreated IOP',
                    'Ischaemic optic neuropathy (AION, NAION)',
                    'Compressive or other visual pathway lesion',
                    'Optic disc drusen',
                    'Cataract'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Cataract depresses the field generally; it doesn’t cause arcuate defects or RNFL thinning.' },
                explain: 'A defect that respects the horizontal raphe on the GCL map points to glaucoma (or a vascular event respecting the raphe).'
            },
            {
                phase: '2. History',
                type: 'reveal',
                text: 'On latanoprost in the right eye only for 3 years; no side effects, good adherence. No previous IOP or field records available, no ophthalmologist. IOP R 18, L 24; CCT 550 OU. Open angles, no PXF or PDS. Discs: tilted, moderate size, CD 0.8 both eyes with rim thinning.'
            },
            {
                phase: '3. Diagnosis and plan',
                type: 'mcq',
                question: '“What’s your diagnosis and plan?”',
                options: [
                    'Right POAG, centre-involving, on treatment; left pre-perimetric POAG or high-risk OHT. Treat the left too; refer.',
                    'Right eye stable, so keep latanoprost unchanged and review in 2 years; the left is normal as its field is clear.',
                    'Stop the latanoprost for a month to find the untreated IOP, then decide on treatment for both eyes in 3 months.',
                    'Both eyes have normal-tension glaucoma; no treatment is needed, since both IOPs are under 25 mmHg.'
                ],
                answer: 0,
                why: {
                    1: 'The left eye has an IOP of 24 and RNFL loss; and with no records, stability isn’t established.',
                    2: 'Stopping a working drop in an eye with centre-involving loss is risky.',
                    3: 'The left IOP is 24, and the right is treated; neither is NTG on these numbers.'
                },
                explain: 'Target for the right eye: lower than 18 given central loss; ask whether 18 is the treated or untreated level.'
            },
            {
                phase: '4. Collaborative care',
                type: 'multi',
                question: '“When is collaborative care with an optometrist not indicated, so only an ophthalmologist should manage?” (RANZCO)',
                options: [
                    'Advanced glaucoma, stable or unstable',
                    'Monocular patients with glaucoma',
                    'Complex ocular pathology or secondary glaucoma (except PXF and PDS)',
                    'History of eye trauma with established glaucoma',
                    'Multiple previous eye surgeries',
                    'Acutely raised or very high IOP (over 35 mmHg)',
                    'Early POAG in a compliant patient'
                ],
                answers: [0, 1, 2, 3, 4, 5],
                why: { 6: 'Early, stable POAG is the typical collaborative care patient.' },
                explain: 'From RANZCO’s collaborative care guideline, section 7 (shown in the recall document). The candidate also listed angle closure, progression on treatment and post-surgery care: also reasonable.'
            },
            {
                phase: '5. Why see an ophthalmologist',
                type: 'mcq',
                question: '“Why is it important that they see the ophthalmologist (within 4 months)? Do you expect the right eye to progress?”',
                options: [
                    'A specialist confirms the diagnosis, sets the plan and can laser or operate; with no records, the rate of loss is unknown.',
                    'Only because the OBA guideline says so; there is no clinical reason at all for an ophthalmologist to see this patient.',
                    'Because the ophthalmologist will stop all of his drops and simply observe the fields from then on.',
                    'Because optometrists can’t measure IOP or fields accurately enough to manage any glaucoma on their own.'
                ],
                answer: 0,
                why: {
                    1: 'The guideline has reasons: confirm the diagnosis, specialist plan, access to treatments.',
                    2: 'Treatment is continued and often escalated.',
                    3: 'Optometrists measure IOP well; the issue is the whole plan.'
                },
                explain: 'The 10:00 candidate felt there was nothing to say about progression with no records: that is the point to make. Rate needs at least 5–6 fields over 2 years.'
            },
            {
                phase: '6. Broken Hill',
                type: 'viva',
                question: '“Say the patient lives in Broken Hill and wants to put off the ophthalmologist. What do you do? What advice do you give when starting drops?”',
                points: [
                    'Explain the risk and why referral matters; offer telehealth or a visiting ophthalmologist; document the advice and his decision',
                    'Start or continue treatment in the meantime, with closer review',
                    'Drop advice: one drop at night, close eyes and press the inner corner 1–2 min, 5 minutes between drops, don’t touch the tip',
                    'Side effects to expect (redness, lashes, colour) and when to come back',
                    'Contraindications checked: pregnancy, uveitis, HSV, CMO risk'
                ],
                explain: 'The 1:00 Wednesday room asked target IOP and its rationale too: say the trial (EMGT, CNTGS or AGIS) behind your number.'
            }
        ]
    },
    {
        id: 'r2026-thu-aau-rural',
        category: 'uveitis',
        title: 'Hypopyon AAU, the Ophthalmologist Is Days Away',
        theme: 'AAU: Rural Management, Synechiae and KPs',
        years: ['2026'],
        patient: '28-year-old man with pain, blur and photophobia, his third episode (Wednesday 10:00 and 11:00, Elizabeth); hypopyon AAU in Thursday 9:20, 10:20, 11:40 (Nicole Carnt) and 2:00 (Lily).',
        stem: 'Photo: diffuse conjunctival redness, nasal more than temporal, circumlimbal flush, a hypopyon and a mid-dilated, irregular pupil.',
        steps: [
            {
                phase: '1. Describe and grade',
                type: 'viva',
                question: '“Describe what you see and grade it.”',
                points: [
                    'Conjunctival redness (e.g. grade 3, Efron or IER) with ciliary (circumlimbal) flush',
                    'Hypopyon: measure its height in mm (there isn’t a standard grading scale; its presence means severe inflammation)',
                    'Irregular pupil from posterior synechiae (iris stuck to the lens)',
                    'Cornea clear (no infiltrate); look for KPs',
                    'Then cells and flare by SUN at the slit lamp'
                ],
                explain: 'Asked in four Thursday rooms: “how do you grade the hypopyon?” Say there isn’t a universal scale; record the height in millimetres.'
            },
            {
                phase: '2. Cells',
                type: 'mcq',
                question: '“The person has 20 cells. What grade according to SUN? Would you feel comfortable treating?”',
                options: [
                    'Grade 2+ (16–25). Yes, without a hypopyon: pred acetate 1% hourly (or after a loading dose), a cycloplegic, review in 24 h.',
                    'Grade 1+ (6–15 cells). Treat with FML 0.1% qid and review in a month, as for any mild anterior uveitis.',
                    'Grade 3+ (26–50 cells). Refer without starting anything, since endorsed optometrists can’t treat grade 3 or worse inflammation.',
                    'Grade 4+ (over 50 cells). Oral prednisolone via the GP is needed, since drops can’t control this much.'
                ],
                answer: 0,
                why: {
                    1: '20 is 2+, and FML is too weak.',
                    2: '20 is 2+; and you can start treatment while referring.',
                    3: '20 is 2+; topical treatment first for unilateral AAU.'
                },
                explain: 'One candidate nearly said grade 1 (6–15); it’s 2+.'
            },
            {
                phase: '3. Rural',
                type: 'mcq',
                question: '“You are rural and can’t get to an ophthalmologist for a few days. How do you treat, and when do you review?”',
                options: [
                    'Pred acetate 1% every 15 min for 1–2 h, then hourly; atropine 1% bd; review in 24 h; GP work-up; phone the ophthalmologist.',
                    'FML 0.1% qid and review in 2 weeks, since intensive steroid drops can’t be used without an ophthalmologist’s approval.',
                    'Do nothing until the ophthalmologist sees him in a few days, since treatment now would mask the diagnosis.',
                    'Oral antibiotics in case the hypopyon is infective, and no steroid until an infection has been ruled out.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Too weak and too slow for hypopyon uveitis.',
                    2: 'Untreated AAU forms synechiae and raises IOP within days.',
                    3: 'A quiet cornea and HLA-B27 picture point to sterile AAU; keep endophthalmitis in mind if there is a surgical or trauma history.'
                },
                explain: 'Recurrent: the GP can order HLA-B27, FBC, ESR, CRP, syphilis serology and a chest X-ray, and refer for imaging (sacroiliac joints).'
            },
            {
                phase: '4. More synechiae',
                type: 'mcq',
                question: '“At 24 hours there are more posterior synechiae. What do you do in the office?”',
                options: [
                    'Break them: atropine 1% (with phenylephrine 2.5% if available) every 15 min in the practice; keep the steroid intensive.',
                    'Pilocarpine 2% every 15 minutes, which constricts the pupil and pulls the iris away from the anterior lens surface.',
                    'Leave them alone, since posterior synechiae can only be broken surgically once they have started to form.',
                    'Stop the steroid, since new synechiae show it isn’t working, and switch to a topical NSAID instead.'
                ],
                answer: 0,
                why: {
                    1: 'A miotic makes synechiae worse.',
                    2: 'Fresh synechiae often break with strong mydriatics.',
                    3: 'The steroid controls the inflammation that forms synechiae.'
                },
                explain: 'Atropine: cycloplegia for pain, breaks and prevents synechiae, stabilises the blood–aqueous barrier. Some need it tds–qid in severe inflammation.'
            },
            {
                phase: '5. Causes and KPs',
                type: 'match',
                question: '“What do you expect when asking about a cough? Why ask about travel?” Match each finding to what it suggests.',
                pairs: [
                    { label: 'Mutton-fat KPs, iris nodules, cough or breathlessness', answer: 'Sarcoidosis or TB (granulomatous)' },
                    { label: 'Fine stellate KPs over the whole endothelium, heterochromia, no synechiae', answer: 'Fuchs heterochromic iridocyclitis' },
                    { label: 'Fine KPs, hypopyon, back pain in a young man', answer: 'HLA-B27 AAU' },
                    { label: 'Travel or residence in a high-TB area, weight loss, night sweats', answer: 'Tuberculosis' },
                    { label: 'Raised IOP, sectoral iris atrophy, reduced corneal sensation', answer: 'Herpetic uveitis' }
                ],
                explain: 'Nicole was impressed by stellate KPs for Fuchs. Also ask about sexual contacts (syphilis).'
            },
            {
                phase: '6. Hypopyon differentials',
                type: 'multi',
                question: 'The 9:20 and 2:00 rooms pushed on differentials for a hypopyon. Which apply?',
                options: [
                    'Endophthalmitis (ask about recent surgery, injections, trauma)',
                    'Microbial keratitis with a hypopyon (look for an ulcer: epithelial and stromal loss)',
                    'Behçet’s disease (mobile hypopyon, oral ulcers)',
                    'Masquerade syndromes (lymphoma, leukaemia)',
                    'Herpetic anterior uveitis (measure the IOP)',
                    'Pinguecula'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'A pinguecula doesn’t cause anterior chamber inflammation.' },
                explain: 'One candidate skipped the IOP and the examiner kept circling back with a herpes tangent until they said it.'
            }
        ]
    },
    {
        id: 'r2026-thu-pxf-oht',
        category: 'glaucoma',
        title: 'Hoarfrost Ring, IOP 18 and 25',
        theme: 'PXF With OHT, Then Advanced PXG',
        years: ['2026'],
        patient: 'Older adult (Thursday 11:40, Rebecca; 2:00, Sophia; Wednesday 1:20 also showed classic PXF on the lens).',
        stem: 'Photo: a frosty ring of material on the anterior lens capsule with a clear zone.',
        steps: [
            {
                phase: '1. The sign',
                type: 'mcq',
                question: '“Describe it. Why is there a clear zone?”',
                options: [
                    'PXF material in a bullseye; the clear zone is where the moving iris rubs it off the capsule.',
                    'A cataract with a ring of calcium deposits, cleared in the centre by the pupil margin.',
                    'Pigment from the iris, deposited in a spiral pattern on the lens by convection currents.',
                    'Fungal plaques on the lens, with a clear zone where the antifungal drops have killed them.'
                ],
                answer: 0,
                why: {
                    1: 'This is extracellular fibrillar material, not calcium.',
                    2: 'A vertical pigment spindle (Krukenberg) is on the endothelium in PDS.',
                    3: 'There is no infection.'
                },
                explain: 'Also look for loss of the pupillary ruff and TIDs at the pupil margin (the 2:00 examiner had to hint for these).'
            },
            {
                phase: '2. Gonioscopy',
                type: 'mcq',
                question: '“What would you see on gonioscopy?”',
                options: [
                    'Patchy, irregular TM pigment and a Sampaolesi line; the angle is usually open, though some are narrower.',
                    'A uniformly dense dark band of pigment in a concave, wide-open angle with a posteriorly bowed iris.',
                    'A widened ciliary body band with torn iris processes in one quadrant and a whiter scleral spur.',
                    'Neovascular vessels crossing the scleral spur and ciliary body band, with early peripheral synechiae.'
                ],
                answer: 0,
                why: {
                    1: 'That is PDS.',
                    2: 'That is angle recession.',
                    3: 'That is neovascular glaucoma.'
                },
                explain: 'The 2:00 candidate said “narrow angle” and corrected it: PXF is mainly open angle, though zonular weakness can let the lens move forward.'
            },
            {
                phase: '3. Diagnosis and treat?',
                type: 'mcq',
                question: 'Fields, discs and CCT normal. IOP 18 right, 25 left. “Diagnosis, and would you treat?”',
                options: [
                    'PXF with OHT in the left eye. Consider treating: PXF doubled progression in EMGT; latanoprost left eye, about 25% lower.',
                    'PXF glaucoma in both eyes: start two drops in each eye today and refer for SLT within the month.',
                    'No disease: PXF material on the lens is only cosmetic and has no effect on the IOP or on surgery.',
                    'Primary angle closure in both eyes: refer for laser iridotomy in both eyes within the week, before the pressure rises any further.'
                ],
                answer: 0,
                why: {
                    1: 'There is no nerve damage, so it isn’t glaucoma yet.',
                    2: 'PXF raises the risk of glaucoma and cataract complications.',
                    3: 'The angles are open.'
                },
                explain: '“Would you treat the other eye?” Monitor it closely (it can convert); if one-eye PGA cosmesis worries the patient, timolol is an option.'
            },
            {
                phase: '4. Changing to timolol',
                type: 'multi',
                question: '“What should you consider when changing from a PGA to a beta blocker?”',
                options: [
                    'Efficacy: latanoprost lowers about 25–35%, timolol about 20–25%; check that timolol can still reach the target',
                    'Contraindications: asthma, severe COPD, bradycardia, heart block, heart failure',
                    'Precautions: already on a systemic beta blocker; young active people (exercise intolerance); depression, myasthenia',
                    'Dose: 0.25–0.5% bd, or the gel once daily in the morning',
                    'Timolol increases uveoscleral outflow like a PGA'
                ],
                answers: [0, 1, 2, 3],
                why: { 4: 'Timolol reduces aqueous production.' },
                explain: 'Punctal occlusion reduces systemic absorption.'
            },
            {
                phase: '5. What the ophthalmologist adds',
                type: 'mcq',
                question: '“What can the ophthalmologist do that you can’t, and how would you co-manage the cataract risk?”',
                options: [
                    'SLT and cataract surgery: weak zonules mean earlier surgery, before the lens is dense, has fewer complications.',
                    'Nothing different, since endorsed optometrists can perform SLT and cataract surgery under their endorsement.',
                    'Laser iridotomy, which stops the fibrillar material forming and so cures pseudoexfoliation in that eye.',
                    'Wait until the cataract is very dense, since PXF eyes do better in surgery once the cataract is mature.'
                ],
                answer: 0,
                why: {
                    1: 'Optometrists in Australia don’t perform SLT or surgery.',
                    2: 'LPI doesn’t treat PXF (unless there is pupil block).',
                    3: 'Dense cataracts mean more energy and more zonular stress.'
                },
                explain: 'Capsular tension rings help with zonular weakness. EAGLE is about lens extraction in angle closure, not PXF.'
            },
            {
                phase: '6. Advanced PXG',
                type: 'reveal',
                text: 'In the 2:00 room: IOP 23 OU; the right field has a superior arcuate with MD −7.x dB and a point of 0 dB within the central 10°; left field clear.'
            },
            {
                phase: '7. Cluster definition',
                type: 'mcq',
                question: '“You said there is no cluster defect in the left eye. What is a cluster defect?”',
                options: [
                    'At least three contiguous points at p < 5% on the pattern deviation plot, one at p < 1%, on one side of the midline.',
                    'Any single point at p < 0.5% anywhere in the field, on either the total or the pattern deviation plot.',
                    'Two points next to each other at p < 2% on the total deviation plot, on either side of the horizontal midline of the field.',
                    'Five or more points depressed by 10 dB or more, but only when they are within the central 10° of fixation.'
                ],
                answer: 0,
                why: {
                    1: 'A single point isn’t a cluster.',
                    2: 'Use the pattern deviation plot, three points, and one side of the meridian.',
                    3: 'Clusters can be anywhere; central involvement is a separate staging question.'
                },
                explain: 'Hodapp-Parrish-Anderson minimum criteria also include a PSD with p < 5% or a GHT outside normal limits.',
                recall: 'The 2:00 candidate said one point at p < 2% and the examiner moved on unhappy. Thursday’s 3:20 room asked the same.'
            },
            {
                phase: '8. Stage and target',
                type: 'mcq',
                question: '“MD −7 and one 0 dB point within 10°. What stage, what target, and which study?”',
                options: [
                    'Advanced: a 0 dB point in the central 10° outranks the MD. Under 18 at every visit (AGIS), lower given PXF.',
                    'Moderate, because the MD is between −6 and −12 dB; target 20% lower, as in the OHTS treatment arm.',
                    'Early, because the other eye is clear and staging uses the better eye; target 25% lower, as in EMGT.',
                    'End stage, since any 0 dB point means end stage; no target is set, because treatment can no longer help.'
                ],
                answer: 0,
                why: {
                    1: 'The 0 dB central point changes the stage; OHTS isn’t about glaucoma.',
                    2: 'Each eye is staged separately.',
                    3: 'Advanced loss still benefits from treatment.'
                },
                explain: '“If the number was higher than 0, would it still be advanced?” With Mills, points under 15 dB within 5° also count; RANZCO counts any loss within 10°.',
                recall: 'The candidate called AGIS the “Advanced Glaucoma Collaborative Study”: it is the Advanced Glaucoma Intervention Study.'
            }
        ]
    },
    {
        id: 'r2026-thu-mk-cl-allergy',
        category: 'cornea',
        title: 'Lens Wearer or Not? Allergic to Cipro?',
        theme: 'MK vs CLPU and Antibiotic Choices',
        years: ['2026'],
        patient: 'Adult with a paracentral corneal infiltrate (Thursday 1:20, 1:40 and 3:20, Lily).',
        stem: 'Photo: a large paracentral corneal infiltrate with an epithelial defect near the visual axis, conjunctival injection and some AC flare.',
        steps: [
            {
                phase: '1. Ulcer',
                type: 'mcq',
                question: '“What is a corneal ulcer? What layers are involved?”',
                options: [
                    'An epithelial defect with stromal infiltration and loss beneath it; by definition it involves the stroma.',
                    'An epithelial defect only, with no stromal involvement, like an abrasion from a foreign body.',
                    'Swelling of the endothelium with epithelial bullae on the surface, from endothelial cell loss and oedema.',
                    'Any white spot anywhere on the cornea, whether or not it stains with fluorescein or is raised.'
                ],
                answer: 0,
                why: {
                    1: 'That is an abrasion or erosion.',
                    2: 'That is bullous keratopathy.',
                    3: 'An infiltrate without an epithelial defect isn’t an ulcer.'
                },
                explain: 'Two Thursday candidates were probed on this and said “epithelial defect” only.'
            },
            {
                phase: '2. CLPU vs MK',
                type: 'match',
                question: '“Differentiate CLPU from MK.” Match each feature.',
                pairs: [
                    { label: 'Small (usually under 1–2 mm), peripheral or mid-peripheral, round', answer: 'CLPU' },
                    { label: 'Mild pain, little or no AC reaction, no discharge', answer: 'CLPU' },
                    { label: 'Epithelial defect as large as the infiltrate, stromal loss', answer: 'MK' },
                    { label: 'Severe pain, photophobia, discharge, AC reaction, central or paracentral', answer: 'MK' }
                ],
                explain: 'CLPU: a small, full-thickness epithelial excavation with a raised infiltrate beneath, but it heals quickly once lenses stop. When in doubt, treat as MK.'
            },
            {
                phase: '3. Chloramphenicol for MK?',
                type: 'mcq',
                question: '“What type of drug is chloramphenicol? Would you give it for MK?”',
                options: [
                    'Bacteriostatic (50S), weak on Pseudomonas: not for MK in a lens wearer; a fluoroquinolone instead.',
                    'Bactericidal (DNA gyrase): it is first line for every MK, whether or not it is lens related.',
                    'Bacteriostatic at the 30S subunit, and good for Pseudomonas, so it is the drug for lens wearers.',
                    'An antifungal, so use it whenever fungal keratitis is suspected after trauma with plant matter.'
                ],
                answer: 0,
                why: {
                    1: 'That is a fluoroquinolone.',
                    2: 'Chloramphenicol is 50S, and weak against Pseudomonas.',
                    3: 'It is an antibiotic, not an antifungal.'
                },
                explain: 'The 3:20 candidate said chloramphenicol for a mild lens-related case: in a lens wearer use a fluoroquinolone.',
                recall: 'One candidate said chloramphenicol acts at 30S: it is 50S.'
            },
            {
                phase: '4. Lens wearer',
                type: 'mcq',
                question: '“Say they are a lens wearer. What would you give, and what at night?”',
                options: [
                    'Cipro 0.3% (or ofloxacin) every 15 min for 6 h, then every 30–60 min day and night (alarms); review next day.',
                    'Ciprofloxacin 0.3% qid during the day only, so that the patient can sleep through the night and rest the eye.',
                    'Ciprofloxacin ointment at night only, since the ointment lasts all night and covers the whole of the next day.',
                    'Chloramphenicol 0.5% hourly by day and chloramphenicol 1% ointment at night, reviewing in about three days.'
                ],
                answer: 0,
                why: {
                    1: 'qid is far too little for MK.',
                    2: 'Ointment alone isn’t enough for MK.',
                    3: 'Chloramphenicol doesn’t cover Pseudomonas well.'
                },
                explain: 'Cipro mechanism: inhibits DNA gyrase (and topoisomerase IV), bactericidal. Side effect: white crystalline precipitate in the ulcer bed.'
            },
            {
                phase: '5. Allergy',
                type: 'mcq',
                question: '“What if they are allergic to ciprofloxacin? To the whole fluoroquinolone class?”',
                options: [
                    'Cipro only: try ofloxacin with care, or refer. Whole class: hospital for fortified cefazolin with tobramycin.',
                    'Chloramphenicol hourly, since it covers everything a fluoroquinolone does, including Pseudomonas species.',
                    'Stop all antibiotics and use a topical steroid until the allergy settles, then restart the cipro.',
                    'Oral ciprofloxacin instead of drops, since a drug allergy only affects the eye drop form of it.'
                ],
                answer: 0,
                why: {
                    1: 'Chloramphenicol doesn’t give equivalent Pseudomonas cover.',
                    2: 'A steroid alone on MK is dangerous.',
                    3: 'Drug allergy is systemic, not limited to the eye.'
                },
                explain: 'Fortified mechanisms: cefazolin is a beta-lactam (cell wall synthesis), gentamicin and tobramycin are aminoglycosides (30S, protein synthesis). Optometrists can’t prescribe fortified drops.'
            },
            {
                phase: '6. Not a lens wearer',
                type: 'multi',
                question: '“What if this wasn’t a lens wearer?” Given the size, what else would you ask about?',
                options: [
                    'Acanthamoeba: swimming or water exposure',
                    'Fungal: plant trauma or a foreign body',
                    'HSV: previous episodes, cold sores',
                    'Ocular surface disease, lid problems, exposure',
                    'Immunosuppression or topical steroid use',
                    'Hay fever'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Hay fever doesn’t predispose to microbial keratitis.' },
                explain: 'Mild, small, peripheral, non-lens: chloramphenicol may be enough. Larger or central: fluoroquinolone and refer.'
            }
        ]
    },
    {
        id: 'r2026-thu-preperimetric-drance',
        category: 'glaucoma',
        title: 'Deep Cups, a Drance Haemorrhage and Scattered Field Points',
        theme: 'Pre-Perimetric NTG and Reading the Field',
        years: ['2026'],
        patient: 'Elderly woman, first routine exam (Thursday 1:20 and 3:20, Sophia).',
        stem: 'Fundus photo: average to large discs, CD 0.7–0.9, deep cups with visible lamina, rim thinning, an inferior disc haemorrhage and an inferior RNFL wedge defect.',
        steps: [
            {
                phase: '1. Tell the patient',
                type: 'mcq',
                question: '“What would you tell the patient about the bleed at the back of the eye?”',
                options: [
                    'A small bleed on the optic nerve that clears in weeks to months, but a sign glaucoma may be active.',
                    'It is a stroke in the eye and she needs to be seen in the emergency department today for a scan.',
                    'It is harmless and means nothing for the eye or for the future, so no follow-up is needed.',
                    'It means the retina is starting to detach, so she needs urgent retinal surgery this week.'
                ],
                answer: 0,
                why: {
                    1: 'A disc haemorrhage isn’t an emergency in itself.',
                    2: 'It is a risk factor for progression (EMGT, OHTS, CNTGS).',
                    3: 'It isn’t a retinal detachment.'
                },
                explain: 'Disc haemorrhages usually clear in about 2–3 months; one candidate said 4–6 weeks. Systemic causes to ask about: hypertension, hypotension, diabetes, anticoagulants.'
            },
            {
                phase: '2. Seeding and reliability',
                type: 'mcq',
                question: 'The blind spot shows 11 dB in another room; Sophia also asked about seeding points. “What is a seeding point error?”',
                options: [
                    'One seed point per quadrant starts the thresholds; if one is wrong, its neighbours are mis-seeded and a quadrant looks low.',
                    'A point where the patient pressed the button before any light appeared, recorded as a false positive.',
                    'A fixation loss, recorded each time the patient sees the target placed in the physiological blind spot.',
                    'A point that had to be tested more than five times in a row because the patient’s answers to it kept changing each time.'
                ],
                answer: 0,
                why: {
                    1: 'That is a false positive.',
                    2: 'That is a fixation loss.',
                    3: 'Points are re-tested in staircases; that isn’t a seeding error.'
                },
                explain: 'Check the four seed points (at ±12–15°) against their neighbours: a large mismatch (around 10 dB) suggests a seeding error, and the field should be repeated.'
            },
            {
                phase: '3. Cataract and the maps',
                type: 'mcq',
                question: '“Say she has a nuclear cataract. How would it affect the field, and which map matters?”',
                options: [
                    'Generalised depression: total deviation low everywhere, removed on pattern deviation.',
                    'A superior arcuate defect that only shows up on the pattern deviation map.',
                    'An enlarged blind spot that only shows up on the grey scale printout.',
                    'No effect: perimetry targets are always bright enough to pass through any cataract.'
                ],
                answer: 0,
                why: {
                    1: 'Cataract causes diffuse loss, not arcuate defects.',
                    2: 'An enlarged blind spot is a disc or peripapillary problem.',
                    3: 'Media opacity lowers sensitivity everywhere.'
                },
                explain: 'Monday’s 3:20 room asked the same thing.'
            },
            {
                phase: '4. CCT 600',
                type: 'mcq',
                question: '“Say IOPs were 12 OU with a CCT of 600. Would you use a correction calculator?”',
                options: [
                    'Only as a rough guide: GAT may overestimate, but the formulas are unreliable for one person.',
                    'Yes: subtract exactly 2 mmHg for every 10 µm above 520, which gives a true IOP of about 4.',
                    'Yes: the correction formulas are validated for every patient and must be used to set targets.',
                    'No: corneal thickness has no effect at all on Goldmann applanation readings in practice.'
                ],
                answer: 0,
                why: {
                    1: 'Linear corrections are inaccurate; that number is absurd.',
                    2: 'They aren’t validated for individuals.',
                    3: 'CCT does affect GAT readings.'
                },
                explain: 'The candidate gave this answer and moved on.'
            },
            {
                phase: '5. Diagnosis and treatment',
                type: 'mcq',
                question: 'IOP 14 OU; the field has three scattered points, only one at p < 0.5%, with no cluster. “Diagnosis, target and study?”',
                options: [
                    'Pre-perimetric NTG: consider a PGA given the disc bleed, aiming 30% lower (CNTGS); do a 10-2.',
                    'POAG with advanced field loss: start two drops today and refer urgently for surgery.',
                    'Normal: three scattered points mean nothing at all, so reassure her and discharge her today.',
                    'NAION: refer to the GP for ESR and CRP and an urgent check for giant cell arteritis.'
                ],
                answer: 0,
                why: {
                    1: 'The IOP is 14 and the field isn’t advanced.',
                    2: 'The disc and RNFL show damage; repeat the field and follow closely.',
                    3: 'The disc is cupped, not pale or swollen.'
                },
                explain: 'NTG typically gives paracentral defects close to fixation, so a 10-2 is worth doing.'
            },
            {
                phase: '6. Progressing at 9',
                type: 'multi',
                question: '“Two years on, IOP 9 on latanoprost, still structure–function progression. Would SLT work? Switch drug? What else?”',
                options: [
                    'SLT is unlikely to lower an IOP of 9 much further',
                    'A further drop or a switch may give little more at this level',
                    'Neuro work-up: the disc, field and progression at low IOP may not be glaucoma',
                    'Refer: the ophthalmologist may consider surgery (trabeculectomy) for a lower target',
                    'Vascular factors: nocturnal hypotension, antihypertensive timing, sleep apnoea',
                    'Stop all treatment since lowering IOP has failed'
                ],
                answers: [0, 1, 2, 3, 4],
                why: { 5: 'Stopping would remove the treatment that slows progression.' },
                explain: 'The 3:20 candidate said SLT, then realised the pressure was already too low; the examiner was steering toward a neuro work-up, then surgery.'
            }
        ]
    },
    {
        id: 'r2026-thu-neuro-fields',
        category: 'neuro',
        title: 'Bitemporal Hemianopia, Then a Left Homonymous Quadrantanopia',
        theme: 'Pointing at the Visual Pathway',
        years: ['2026'],
        patient: 'Field printouts handed over with a visual pathway diagram (Thursday 9:40, 11:40 and 12:00, Rebecca).',
        stem: 'A 24-2 field for each eye showing loss in both temporal hemifields, respecting the vertical midline. The GHT reads “outside normal limits”.',
        steps: [
            {
                phase: '1. Describe',
                type: 'mcq',
                question: '“Describe it and go through differentials.”',
                options: [
                    'Bitemporal hemianopia respecting the vertical midline: chiasm, most often a pituitary adenoma.',
                    'Bilateral glaucoma: the GHT is outside normal limits, which confirms glaucomatous field loss.',
                    'Bilateral NAION, since altitudinal defects respecting a midline are typical of it.',
                    'Retinitis pigmentosa, since the loss is in the periphery of both fields at once.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'The GHT compares upper and lower hemifields, so it can flag any asymmetric loss; it doesn’t prove glaucoma.',
                    2: 'Altitudinal defects respect the horizontal midline.',
                    3: 'RP gives ring scotomas and constriction, not hemianopia.'
                },
                explain: 'The 11:40 candidate explained the GHT result and named the chiasm before being shown the diagram.'
            },
            {
                phase: '2. Action',
                type: 'mcq',
                question: '“What would you do?”',
                options: [
                    'Urgent referral (ophthalmologist, neurologist or GP for MRI); emergency if sudden with headache.',
                    'Repeat the field in 6 months to check the defect is real before referring the patient anywhere.',
                    'Start a PGA, since a defect in both eyes is glaucoma until proven otherwise, and refer in 4 months.',
                    'No action is needed, since bitemporal loss is a normal age change in the peripheral field.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'A chiasmal lesion can’t wait 6 months.',
                    2: 'This field doesn’t look like glaucoma.',
                    3: 'It isn’t an age change.'
                },
                explain: 'Ask about headache, hormone symptoms (galactorrhoea, menstrual changes, acromegaly) and check colour vision and discs (band atrophy).'
            },
            {
                phase: '3. Quadrantanopia',
                type: 'mcq',
                question: 'At 9:40: a left homonymous superior quadrantanopia. “Show me where the lesion is.”',
                options: [
                    'Right temporal lobe radiation (Meyer’s loop), “pie in the sky”; refer urgently the same day.',
                    'Left parietal lobe, since left-sided field loss comes from the left side of the brain.',
                    'The optic chiasm, since quadrantanopias come from compression of the chiasm from directly below.',
                    'The left optic nerve, since only the left eye’s field matters for a left-sided defect.'
                ],
                answer: 0,
                critical: true,
                why: {
                    1: 'Left field loss comes from the right side of the brain, and superior loss from the temporal lobe.',
                    2: 'Chiasmal lesions give bitemporal defects.',
                    3: 'Homonymous loss affects both eyes and is retrochiasmal.'
                },
                explain: 'Parietal (upper) radiations give inferior quadrantanopias (“pie on the floor”).'
            },
            {
                phase: '4. A new glaucoma suspect',
                type: 'mcq',
                question: 'At 12:00 the examiner switched to a new patient: CD 0.75, IOP 17, open angles, no RNFL loss, clear field. “Diagnosis, review, and if a field defect appears later?”',
                options: [
                    'Glaucoma suspect (large cup only): review in 6 months, then yearly if stable; a PGA if loss appears.',
                    'NTG: start two drops today, since a cup of 0.75 with an IOP of 17 is glaucoma until proven otherwise.',
                    'Normal: discharge to a 5-year recall, since the field and RNFL are clear and nothing needs watching.',
                    'Pituitary adenoma, given the previous patient’s field: refer for an urgent MRI of the brain and orbits.'
                ],
                answer: 0,
                why: {
                    1: 'There is no damage or field loss yet.',
                    2: 'A large cup needs a baseline and follow-up.',
                    3: 'This disc and field don’t suggest a chiasmal lesion.'
                },
                explain: 'Check the disc size: a large disc can have a large cup normally.'
            }
        ]
    }
);
