/* =========================================================
   ONE LAST MERRY CHRISTMAS
   Main JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
       ===================================================== */

    const opening =
        document.getElementById("opening");

    const openLetter =
        document.getElementById("envelope");

    const fireworks =
        document.getElementById("fireworks");

    const mainContent =
        document.getElementById("main-content");

    const letterText =
        document.getElementById("letter-text");


    /* =====================================================
       ROSES
       ===================================================== */

    const roseCount =
        document.getElementById("rose-count");

    const roseProgressBar =
        document.getElementById("rose-progress-bar");

    const roseBouquet =
        document.getElementById("rose-bouquet");

    const collectedRoses =
        document.getElementById("collected-roses");

    const gardenButton =
        document.getElementById("garden-button");


    /* =====================================================
       MEMORY GARDEN
       ===================================================== */

    const memoryGarden =
        document.getElementById("memoryGarden");

    const gardenContinue =
        document.getElementById("gardenContinue");


    /* =========================================================
   VOICE PLAYER — 7 RECORDINGS
========================================================= */

const voiceSection =
    document.getElementById("voice-section");

const voicePlayer =
    document.getElementById("voice-player");

const voiceAudio =
    document.getElementById("voice-audio");

const playIcon =
    document.getElementById("play-icon");

const voicePlayButton =
    document.getElementById("voice-play-button");

const voicePrevious =
    document.getElementById("voice-previous");

const voiceNext =
    document.getElementById("voice-next");

const voiceNumber =
    document.getElementById("voice-number");

const voiceTitle =
    document.getElementById("voice-title");

const voiceDescription =
    document.getElementById("voice-description");

const voiceTime =
    document.getElementById("voice-time");

const voiceDuration =
    document.getElementById("voice-duration");

const voiceProgressTrack =
    document.getElementById("voice-progress-track");

const voiceProgressBar =
    document.getElementById("voice-progress-bar");

const voiceStatus =
    document.getElementById("voice-status");

    /* =========================================================
   RECORDING LIST
========================================================= */

const voiceRecordings = [

    {
        file: "assets/audio/recording1.mp3",
        title: "Recording 1",
        description: "Me greeting you for Christmas >ᴗ<"
    },

    {
        file: "assets/audio/recording2.mp3",
        title: "Recording 2",
        description: "Me saying the stuff I wanted to vent out (๑•ᴗ•๑)"
    },

    {
        file: "assets/audio/recording3.mp3",
        title: "Recording 3",
        description: "Me saying sorry... sincerely this time (｡◕‿◕｡)"
    },

    {
        file: "assets/audio/recording4.mp3",
        title: "Recording 4",
        description: "Me being thankful for you, really... (If ever you found your man) ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧"
    },

    {
        file: "assets/audio/recording5.mp3",
        title: "Recording 5",
        description: "Me being nervous while saying this (´｡• ᵕ •｡)"
    },

    {
        file: "assets/audio/recording6.mp3",
        title: "Recording 6",
        description: "Me being ready... or not? To finally face you, even if it's virtual (◕ᴗ◕✿)"
    },

    {
        file: "assets/audio/recording7.mp3",
        title: "Recording 7",
        description: "Please!!! (˶ᵔ ᵕ ᵔ˶)"
    }

];


let currentVoiceIndex = 0;


    /* =====================================================
       GOODBYE
       ===================================================== */

    const goodbyeButton =
        document.getElementById("goodbye-button");

    const goodbyeSection =
        document.getElementById("goodbye-section");

        /* =====================================================
   GOODBYE → RETURN LETTER TO ENVELOPE
===================================================== */

const returnToEnvelope =
    document.getElementById("return-to-envelope");


if (returnToEnvelope) {

    returnToEnvelope.addEventListener(
        "click",
        () => {

            if (returnToEnvelope.classList.contains("returning")) {
                return;
            }


            returnToEnvelope.classList.add(
                "returning"
            );


            /*
             * Create the little paper that will
             * fly back into the envelope.
             */

            const returningPaper =
                document.createElement("div");

            returningPaper.className =
                "returning-paper";


            returningPaper.innerHTML = `
                <div class="returning-paper-content">

                    <span>
                        One Last Merry Christmas
                    </span>

                    <strong>
                        Until next time... ♡
                    </strong>

                </div>
            `;


            document.body.appendChild(
                returningPaper
            );


            /*
             * Bring the opening screen back
             * underneath the returning paper.
             */

            if (opening) {

                opening.classList.remove(
                    "hidden"
                );

                opening.classList.add(
                    "return-mode"
                );
            }


            /*
             * Give the browser one frame to
             * display the paper before moving it.
             */

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    const envelope =
                        document.getElementById(
                            "envelope"
                        );


                    if (!envelope) {
                        return;
                    }


                    const envelopeRect =
                        envelope.getBoundingClientRect();


                    const envelopeCenterX =
                        envelopeRect.left +
                        (envelopeRect.width / 2);


                    const envelopeCenterY =
                        envelopeRect.top +
                        (envelopeRect.height / 2);


                    returningPaper.style.left =
                        `${envelopeCenterX}px`;

                    returningPaper.style.top =
                        `${envelopeCenterY}px`;


                    returningPaper.style.width =
                        `${Math.min(
                            envelopeRect.width * 0.55,
                            180
                        )}px`;

                    returningPaper.style.height =
                        `${Math.min(
                            envelopeRect.height * 0.55,
                            110
                        )}px`;


                    returningPaper.style.transform =
                        "translate(-50%, -50%) rotate(8deg) scale(0.35)";


                    returningPaper.style.opacity =
                        "0.2";

                });

            });


            /*
             * After the paper reaches the envelope,
             * restart the whole experience.
             */

            setTimeout(
                () => {

                    window.location.reload();

                },
                1900
            );

        }
    );

}


    /* =====================================================
       CHRISTMAS WISH
       ===================================================== */

    const wishSection =
        document.getElementById("wish-section");

    const wishInput =
        document.getElementById("wish-input");

    const wishSubmit =
        document.getElementById("wish-submit");

    const wishResponse =
        document.getElementById("wish-response");

    const wishContinue =
        document.getElementById("wish-continue");

    const wishCharacterCount =
        document.getElementById(
            "wish-character-count"
        );

    const wishShare =
        document.getElementById("wish-share");

    const wishCardText =
        document.getElementById("wish-card-text");

    const wishCardCapture =
        document.getElementById("wish-card-capture");


    /* =====================================================
       LETTER CONTENT
       ===================================================== */

    const letter = [

        {
            type: "paragraph",
            text: `Dear Mischie,`
        },

        {
            type: "paragraph",
            text: `I don't actually know what to say while writing this letter for you because it's almost 2 years since we didn't talk about each other, it was my very fault that I left you without any reason and did not try to explain it clearly on why I did that.`
        },

        {
            type: "paragraph",
            text: `Yes I'm truly at fault for everything that happened in our past relationship, I didn't handle it properly, I didn't take it seriously, I didn't put effort into it, that is why I decided to leave without saying anything thinking that it would vanish the traces of you being my first love.`
        },

        {
            type: "paragraph",
            text: `But I was wrong, to my heart it still calls for your name, to my brain it still thinks about you, I was just not aware of it. Till days past, this feeling that I cooped up with still grows bigger and bigger until it explodes.`
        },

        {
            type: "paragraph",
            text: `Leaving you without saying anything is my biggest regret yet the not the best choice I have. Because I don't really know how to express my feelings for you.`
        },

        {
            type: "paragraph",
            text: `But here on out let me tell you everything that I want to tell you, this might be long but it's worth reading(I guess or maybe not).`
        },

        {
            type: "paragraph",
            text: `When our first encounter was in the science Investigatory Project where I first saw you, you were the smallest in your group with a mask on so I didn't bother looking at you, but I like your eyes like really, and days later you remove your mask and that was the first I saw your face, I was like "This girl is actually cute, like I was very astonish when I first saw you.`
        },

        {
            type: "paragraph",
            text: `When you first messaged me online, I was very stunned at the moment because we're making a film, I was questioning myself "Why was this girl message me and not my other members?", suddenly a question sparked my head out of a joke, "Maybe she liked me?, or Maybe she was just amazed by our project", and this made me grew curios about you, so I stalked you, and add you after(I think?).`
        },

        {
            type: "paragraph",
            text: `As we talk and talk longer within those days and sleepless nights, one thing for sure is that, what I'm feeling towards you was not "I want to be friend with her, I want to go beyond that", I'm too obsessed with you to the point that your so duper cute and beautiful at the same time that I'm afraid that other man could take you away easily.`
        },

        {
            type: "paragraph",
            text: `But guess what you stayed with which makes me fond of you more and more.`
        },

        {
            type: "paragraph",
            text: `Moving on, it's still pretty funny to me this message`
        },

        {
            type: "quote",
            text: `“One last question po”`
        },

        {
            type: "paragraph",
            text: `could end our conversation, buttttt because of my nature of talking to others without fear that time I was still to hold longer to our conversation until we get closer and closer that I didn't think we could become online friends in such a short time, and become friends after and and so on.`
        },

        {
            type: "paragraph",
            text: `I still remember calling me kuya which is pretty funny to me anddddddd know this`
        },

        {
            type: "quote",
            text: `“Kuya can i have the permission to share your post po about sa film nyo, I am a very supportive fb friend 😄”`
        },

        {
            type: "paragraph",
            text: `HAHAHAHAHA i wish I could hear this from you again in person this time, this one too`
        },

        {
            type: "quote",
            text: `“Hello kuyaa, may club na po ba kayong sinalihan sa school?”`
        },

        {
            type: "paragraph",
            text: `HAHAHAHAHA you're so talkative back then that I could think "Oh so this my own trait is being used to me" ahhhh thing.`
        },

        {
            type: "paragraph",
            text: `We talk about school things back then like I'm your senior giving you advice on what to watch or what to do, and you're my junior who's curious about every little thing in the shs strand, we also talked every teacher I encountered with na and yung mga ma e-encounter mo plang, Sir Kevin and Dir Dexie was the two teachers you almost talked about because of your strand back then.`
        },

        {
            type: "paragraph",
            text: `grabe I feel powerful that time kasi imagine may junior akong talkative non, panay tanong kung sinong teach mataas mag bigay sinong hindi sinong mabait sinong iiwasan, and yeah you bested me in every little way, lahat ng mga nangyayari sa araw ko na ke-kwento ko sayo tas one thing lang ang nag bibigay sakin ng energy non which is`
        },

        {
            type: "quote",
            text: `“Go kuya kaya mo Yan 🥺”`
        },

        {
            type: "paragraph",
            text: `this simple message is what I appreciated almost every time na may mga mabibigat na pinapagawa samin or either bad day and such, I wanna say thank you for those words that encourages me to do task that seems impossible to do because of many workloads, "but hey I can do it" ahhh thing.`
        },

        {
            type: "paragraph",
            text: `Another story timeline this time?, yeah nohhh we'll continue the story, see this?`
        },

        {
            type: "quote",
            text: `“Kuya may itatanong kapa po ba or sasabihin”`
        },

        {
            type: "paragraph",
            text: `HAHAHAHAHA this made me caught off on guard kasi I was typing something to you that I can't remember it na, pero bigla lang nag chat kasi nakita mong typing akoooo [😭], and yeahhhhhhh there's another story.`
        },

        {
            type: "paragraph",
            text: `where you have other account which is called "Graham Ball Seller" with your picture attached to it, I also remember na you want to hear my compliment back then,`
        },

        {
            type: "quote",
            text: `“Cute ba kuya gusto mo sayo nlng”`
        },

        {
            type: "paragraph",
            text: `also this message was a shocked to me cuz why the heck would you give me your image to a someone who's only your online friend, and here's me [😒] who also accept it after because of I dunno my instincts tells me to?, or is it because I want you because your cute?, but either way yeah it happens.`
        },

        {
            type: "paragraph",
            text: `It's still pretty funny to me, that I remember most of -`
        },

        {
            type: "paragraph",
            text: `Sa Isang poem`
        },

        {
            type: "quote",
            text: `I take a step away to go far before you knew, but still ended up finding my way back to you.

How can I move on to you, when every path I take leads me back to you

- someone`
        },

        {
            type: "paragraph",
            text: `Basta HAHAHAHAHHA, sana kung makita man kita ulit, my courage akong lumapit at mag gesture, pero for now, maybe not?`
        },

        {
            type: "paragraph",
            text: `I don't know if something changed to me or I'm the same as before?, d ko tlaga malalaman unless someone from past told me too?, pero yeah goodbye, staysafe, be happy always because I'm happy if you are, and goodluck to your relationship your currently having, gonna support you too from the shadows.`
        },

        {
            type: "paragraph",
            text: `Basta pag nakita moko changed person nako mwehehehehhe.`
        },

        {
            type: "paragraph",
            text: `Btw, bat nawala chieeryyyy na acct mo sa TikTok?, de jk, sorry na byeeeeeee~~~~~.`
        },

        {
            type: "paragraph",
            text: `Bilang compensates sa mga actions na nagawa ko at pag ghost ko sayo at lalo na sa pag hindi ko pag harap sayo, eto may "Your wish and I'll grant it", Basta within my power lang ah.`
        },

        {
            type: "paragraph",
            text: `Lately, whenever I play "Merry Christmas I miss and and Merry Christmas please don't call" suddenly you appear in my mind where I talk to you somewhere but seems vivid to me...`
        },

        {
            type: "paragraph",
            text: `These two songs remind me of you as well as the favorite fruit that I ate a while ago which is Watermelon.`
        },

        {
            type: "paragraph",
            text: `WAHHHHHHHH ah basta yoko na`
        },

        {
            type: "paragraph",
            text: `Maybe this was all useless after all if I'm not brave enough to send this to you, I think the sole reason I'm doing this was maybe to free myself from having flashbacks of our past when I still see you.`
        },

        {
            type: "paragraph",
            text: `I can't seem to move on like why?, why can't I move on from you?, there's so many girls out there and yet my mind and heart only screams your name... Why is that?.`
        },

        {
            type: "paragraph",
            text: `It's all useless anyways so my only solution was if I talked with you once more... Will my heart and mind finally feel at ease?.`
        },

        {
            type: "paragraph",
            text: `I'm trying to find out as a talk to you. But.... Maybe never mind.`
        },

        {
            type: "paragraph",
            text: `Nag talk to myself lang ako sorry HAHAHAHHA`
        },

        {
            type: "paragraph",
            text: `Uhmmmm, is it weird if I say that I miss you? I don't know why I feel like this, but yeah I'm feeling this way because you're too cute that hugging you tightly was one of my dreams back then, but was afraid to do it. It might make us awkward to each other ehehe.`
        },

        {
            type: "paragraph",
            text: `What do you think of me when you're with me? I was hiding my true self from you when I was with you back then, I was really really afraid and overthinking all the time and questioning myself, what if I show my real self to you? Do you think you'll accept me? Who knows, it's all too late now.`
        },

        {
            type: "paragraph",
            text: `About the real me, I'm always saying cursing bad words, lazy motherfucker, a sleepy idiot, poor, not so genius, etc. That's the real me that I've been afraid to show you. It's always a weakness of mine that it became a habit of wearing a "mask" just to make myself look presentable and handsome??? Outside.`
        },

        {
            type: "paragraph",
            text: `Why did I do this? Or rather, why did I appear to you? Or suddenly show up out of nowhere and at this time and day? I honestly want to confront you back then but just don't know what to say, or what to talk about, or what to answer to all your questions, or whatever it is, I just don't know, but my heart tells me that this is the right time and my brain agreed with it, so here I am now making this long message.`
        },

        {
            type: "paragraph",
            text: `To be honest, this is my first time sending someone a really really really long message because it's YOU I'm sending it to, you're just different to other girls in this generation, or is it just me?`
        },

        {
            type: "paragraph",
            text: `Your presence always terrifies me, one wrong move of mine and I might ask for your apology a hundred times.`
        },

        {
            type: "paragraph",
            text: `mga pinagagawa ko. Alam ko hindi na pwede maging "Tayo" ulit kasi may chance na masaktan kita ulit. Pero kung may small glimmer of hope na sinasabi na maging Tayo ulit, kukunin ko yung chance na iyon para mapakita ko sayo kung gaano kita kamahal. (Ayoko naaaa!!!, ang cringe ng mga pinagsasabi ko) pero fr fr yan ah.`
        },

        {
            type: "paragraph",
            text: `Pero sa ngayon, I'll focus on my studies because I want my group to be one of the best systems this year, I'm not expecting so much but yeah sana palarin. And you also focus on your own too. Imma stop being a lover boy for now and seek peace for the better of the country (de jk). Wala na talaga akong masabi kundi. Merry Christmas to you! I hope you have a great Christmas this year andd also happy new year!!! (Currently I'm in my province, and also the time where our second reunion is happening, just like before).`
        },

        {
            type: "paragraph",
            text: `Eto last....`
        },

        {
            type: "paragraph",
            text: `I really wish you good health at be happy always and goodluck sa academic s mo boss kahit alam kong hahakutin mo lahat yan kasi wala sobrang talino mo tas ang cute at ganda mopa tas ayun sinayang ko kasi napaka bonak ko pero siguro I'll take it as a lesson nlang na next time I'll treat a girl better pero low-key wishing na katulad mo WHAHAHAHAHAHA`
        },

        {
            type: "paragraph",
            text: `Sige na nga dito nako mag end paalam na tlagaa fr fr....`
        },

        {
            type: "paragraph",
            text: `- Wayne the sleepyhead idiot who doesn't know how to love.`
        }
    ];


    /* =====================================================
       12 ROSES
       ===================================================== */

    const TOTAL_ROSES = 12;

    let rosesFound = 0;

    const roses = [
        {
            id: 1,
            message: "For the memories we once made."
        },
        {
            id: 2,
            message: "For the moments that still make me smile."
        },
        {
            id: 3,
            message: "For the things I never got to say."
        },
        {
            id: 4,
            message: "For the version of us that once existed."
        },
        {
            id: 5,
            message: "For every little moment I secretly treasured."
        },
        {
            id: 6,
            message: "For the laughter that made ordinary days special."
        },
        {
            id: 7,
            message: "For the courage I never quite had."
        },
        {
            id: 8,
            message: "For everything I learned from knowing you."
        },
        {
            id: 9,
            message: "For the memories I will carry quietly."
        },
        {
            id: 10,
            message: "For the things that were beautiful while they lasted."
        },
        {
            id: 11,
            message: "For letting me experience something I will never forget."
        },
        {
            id: 12,
            message: "For one last Christmas wish."
        }
    ];


    /* =====================================================
       ROSE POSITIONS
       ===================================================== */

    const rosePositions = [
        2,
        5,
        8,
        11,
        15,
        18,
        22,
        26,
        30,
        34,
        38,
        42
    ];


    /* =====================================================
       CREATE SCATTERED ROSE
       ===================================================== */

    function createScatteredRose(rose) {

        const wrapper =
            document.createElement("div");

        wrapper.className =
            "scattered-rose-wrapper";

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "scattered-rose";

        button.dataset.roseId =
            rose.id;

        button.setAttribute(
            "aria-label",
            `Find hidden rose ${rose.id}`
        );

        button.innerHTML = `
            <span class="scattered-rose-glow"></span>

            <span class="scattered-rose-flower">
                🌹
            </span>

            <span class="scattered-rose-sparkle">
                ✦
            </span>

            <span class="scattered-rose-number">
                ${String(rose.id).padStart(2, "0")}
            </span>

            <span class="scattered-rose-hint">
                find me
            </span>
        `;

        button.addEventListener(
            "click",
            () => {

                collectScatteredRose(
                    rose,
                    button
                );

            }
        );

        button.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    collectScatteredRose(
                        rose,
                        button
                    );
                }

            }
        );

        wrapper.appendChild(button);

        return wrapper;
    }


    /* =====================================================
       BUILD LETTER
       ===================================================== */

    function buildLetter() {

        if (!letterText) {
            return;
        }

        letterText.innerHTML = "";

        let roseIndex = 0;

        letter.forEach(
            (item, index) => {

                const element =
                    document.createElement("div");

                element.className =
                    item.type === "quote"
                        ? "letter-quote"
                        : "letter-paragraph";

                element.textContent =
                    item.text;

                letterText.appendChild(
                    element
                );

                if (
                    roseIndex < TOTAL_ROSES &&
                    rosePositions.includes(index)
                ) {

                    const rose =
                        roses[roseIndex];

                    const roseWrapper =
                        createScatteredRose(
                            rose
                        );

                    letterText.appendChild(
                        roseWrapper
                    );

                    roseIndex++;
                }
            }
        );
    }


    /* =====================================================
       COLLECT ROSE
       ===================================================== */

    function collectScatteredRose(
        rose,
        roseElement
    ) {

        if (!roseElement) {
            return;
        }

        if (
            roseElement.classList.contains(
                "found"
            )
        ) {
            return;
        }

        roseElement.classList.add(
            "found"
        );

        roseElement.disabled =
            true;

        rosesFound++;

        if (roseCount) {

            roseCount.textContent =
                `${rosesFound} / ${TOTAL_ROSES} Roses Found`;

        }

        if (roseProgressBar) {

            const progress =
                (rosesFound / TOTAL_ROSES) * 100;

            roseProgressBar.style.width =
                `${progress}%`;
        }

        addRoseToCollection(
            rose
        );

        createRoseSparkles(
            roseElement
        );

        showRoseMessage(
            rose.message
        );

        if (
            rosesFound >= TOTAL_ROSES
        ) {

            setTimeout(
                () => {

                    completeRoseCollection();

                },
                900
            );
        }
    }


    /* =====================================================
       COLLECTED ROSES
       ===================================================== */

    function addRoseToCollection(
        rose
    ) {

        if (!collectedRoses) {
            return;
        }

        const flower =
            document.createElement("span");

        flower.className =
            "collected-rose";

        flower.textContent =
            "🌹";

        flower.setAttribute(
            "aria-label",
            `Collected rose ${rose.id}`
        );

        flower.style.setProperty(
            "--flower-index",
            rosesFound
        );

        collectedRoses.appendChild(
            flower
        );
    }


    /* =====================================================
       ROSE SPARKLES
       ===================================================== */

    function createRoseSparkles(
        target
    ) {

        if (!target) {
            return;
        }

        const sparkleContainer =
            document.createElement("div");

        sparkleContainer.className =
            "rose-sparkle-burst";

        const symbols = [
            "✦",
            "✧",
            "♡",
            "❀",
            "✦",
            "·"
        ];

        symbols.forEach(
            (symbol, index) => {

                const sparkle =
                    document.createElement("span");

                sparkle.textContent =
                    symbol;

                sparkle.style.setProperty(
                    "--sparkle-index",
                    index
                );

                sparkleContainer.appendChild(
                    sparkle
                );
            }
        );

        target.appendChild(
            sparkleContainer
        );

        setTimeout(
            () => {

                if (
                    sparkleContainer &&
                    sparkleContainer.parentNode
                ) {

                    sparkleContainer.remove();
                }

            },
            1000
        );
    }


    /* =====================================================
       ROSE MESSAGE
       ===================================================== */

    function showRoseMessage(
        message
    ) {

        const oldMessage =
            document.querySelector(
                ".rose-floating-message"
            );

        if (oldMessage) {

            oldMessage.classList.remove(
                "show"
            );

            setTimeout(
                () => {

                    if (
                        oldMessage &&
                        oldMessage.parentNode
                    ) {

                        oldMessage.remove();
                    }

                },
                250
            );
        }

        const messageElement =
            document.createElement("div");

        messageElement.className =
            "rose-floating-message";

        messageElement.innerHTML = `
            <span class="message-flower">
                🌹
            </span>

            <span>
                ${message}
            </span>
        `;

        document.body.appendChild(
            messageElement
        );

        requestAnimationFrame(
            () => {

                messageElement.classList.add(
                    "show"
                );

            }
        );

        setTimeout(
            () => {

                messageElement.classList.remove(
                    "show"
                );

                setTimeout(
                    () => {

                        if (
                            messageElement &&
                            messageElement.parentNode
                        ) {

                            messageElement.remove();
                        }

                    },
                    350
                );

            },
            2600
        );
    }


    /* =====================================================
       COMPLETE ROSE COLLECTION
       ===================================================== */

    function completeRoseCollection() {

        if (!roseBouquet) {
            return;
        }

        if (roseCount) {

            roseCount.textContent =
                "12 / 12 Roses Found 🌹";
        }

        roseBouquet.classList.remove(
            "hidden"
        );

        setTimeout(
            () => {

                roseBouquet.classList.add(
                    "bloomed"
                );

            },
            50
        );

        const hiddenMemory =
            roseBouquet.querySelector(
                ".hidden-memory"
            );

        if (hiddenMemory) {

            hiddenMemory.classList.add(
                "memory-revealed"
            );
        }

        createCompletionSparkles();

        setTimeout(
            () => {

                roseBouquet.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            },
            350
        );
    }


    /* =====================================================
       COMPLETION SPARKLES
       ===================================================== */

    function createCompletionSparkles() {

        if (!roseBouquet) {
            return;
        }

        const sparkleContainer =
            document.createElement("div");

        sparkleContainer.className =
            "bouquet-sparkles";

        const symbols = [
            "✦",
            "✧",
            "♡",
            "✦",
            "❀",
            "✧",
            "♡",
            "✦",
            "·",
            "❀"
        ];

        symbols.forEach(
            (symbol, index) => {

                const sparkle =
                    document.createElement("span");

                sparkle.textContent =
                    symbol;

                sparkle.style.setProperty(
                    "--sparkle-index",
                    index
                );

                sparkleContainer.appendChild(
                    sparkle
                );
            }
        );

        roseBouquet.appendChild(
            sparkleContainer
        );
    }


    /* =====================================================
       FIREWORKS
       ===================================================== */

    function launchFireworks() {

        if (!fireworks) {
            return;
        }

        fireworks.innerHTML = "";

        const colors = [
            "#ff4f81",
            "#ff6b9a",
            "#ffd166",
            "#ff9f1c",
            "#c77dff",
            "#9b5de5",
            "#4cc9f0",
            "#00f5d4",
            "#ffffff"
        ];

        const positions = [
            {
                x: 25,
                y: 30
            },
            {
                x: 72,
                y: 25
            },
            {
                x: 50,
                y: 42
            }
        ];

        positions.forEach(
            (position, index) => {

                setTimeout(
                    () => {

                        const centerX =
                            window.innerWidth *
                            (position.x / 100);

                        const centerY =
                            window.innerHeight *
                            (position.y / 100);

                        for (
                            let i = 0;
                            i < 32;
                            i++
                        ) {

                            const spark =
                                document.createElement(
                                    "span"
                                );

                            spark.className =
                                "firework";

                            spark.style.left =
                                `${centerX}px`;

                            spark.style.top =
                                `${centerY}px`;

                            const angle =
                                (Math.PI * 2 * i) /
                                32;

                            const distance =
                                60 +
                                Math.random() * 130;

                            spark.style.setProperty(
                                "--x",
                                `${Math.cos(angle) * distance}px`
                            );

                            spark.style.setProperty(
                                "--y",
                                `${Math.sin(angle) * distance}px`
                            );

                            const color =
                                colors[
                                    Math.floor(
                                        Math.random() *
                                        colors.length
                                    )
                                ];

                            spark.style.setProperty(
                                "--firework-color",
                                color
                            );

                            spark.style.animationDelay =
                                `${Math.random() * 0.15}s`;

                            fireworks.appendChild(
                                spark
                            );
                        }

                    },
                    index * 350
                );
            }
        );

        setTimeout(
            () => {

                fireworks.innerHTML = "";

            },
            2800
        );
    }


    /* =====================================================
       OPEN LETTER
       ===================================================== */

    let openingInProgress =
        false;

    function openTheLetter(event) {

        if (event) {
            event.preventDefault();
        }

        if (
            !opening ||
            !mainContent ||
            openingInProgress
        ) {
            return;
        }

        if (
            opening.classList.contains(
                "seal-broken"
            )
        ) {
            return;
        }

        openingInProgress =
            true;

        opening.classList.add(
            "seal-broken"
        );

        const seal =
            openLetter
                ? openLetter.querySelector(
                    ".wax-seal"
                )
                : null;

        if (seal) {

            seal.classList.add(
                "seal-activated"
            );
        }

        launchFireworks();

        const reducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        const transitionTime =
            reducedMotion
                ? 150
                : 3200;

        setTimeout(
            () => {

                opening.classList.add(
                    "hidden"
                );

                mainContent.classList.remove(
                    "hidden"
                );

                window.scrollTo({
                    top: 0,
                    behavior: "auto"
                });

                openingInProgress =
                    false;

            },
            transitionTime
        );
    }


    /* =====================================================
       ENVELOPE EVENTS
       ===================================================== */

    if (openLetter) {

        openLetter.addEventListener(
            "click",
            openTheLetter
        );

        const seal =
            openLetter.querySelector(
                ".wax-seal"
            );

        if (seal) {

            seal.setAttribute(
                "role",
                "button"
            );

            seal.setAttribute(
                "tabindex",
                "0"
            );

            seal.setAttribute(
                "aria-label",
                "Break the wax seal and open the Christmas letter"
            );

            seal.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    event.stopPropagation();

                    openTheLetter(
                        event
                    );
                }
            );

            seal.addEventListener(
                "keydown",
                (event) => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        event.stopPropagation();

                        openTheLetter(
                            event
                        );
                    }
                }
            );
        }

        openLetter.addEventListener(
            "keydown",
            (event) => {

                if (
                    seal &&
                    event.target === seal
                ) {
                    return;
                }

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    openTheLetter(
                        event
                    );
                }
            }
        );
    }


    /* =====================================================
       HIDDEN MEMORY → CHRISTMAS WISH
       ===================================================== */

    if (gardenButton) {

        gardenButton.addEventListener(
            "click",
            (event) => {

                event.preventDefault();
                event.stopPropagation();

                gardenButton.classList.add(
                    "bloom-active"
                );

                setTimeout(
                    () => {

                        if (wishSection) {

                            wishSection.classList.remove(
                                "hidden"
                            );

                            wishSection.scrollIntoView({
                                behavior: "smooth",
                                block: "center"
                            });
                        }

                        gardenButton.classList.remove(
                            "bloom-active"
                        );

                    },
                    500
                );
            }
        );
    }


    /* =====================================================
       WISH CHARACTER COUNT
       ===================================================== */

    if (
        wishInput &&
        wishCharacterCount
    ) {

        wishInput.addEventListener(
            "input",
            () => {

                const length =
                    wishInput.value.length;

                wishCharacterCount.textContent =
                    `${length} / 300`;
            }
        );
    }


    /* =====================================================
       MAKE A WISH
       ===================================================== */

    if (wishSubmit) {

        wishSubmit.addEventListener(
            "click",
            () => {

                const wish =
                    wishInput
                        ? wishInput.value.trim()
                        : "";

                /* -----------------------------------------
                   EMPTY WISH
                ----------------------------------------- */

                if (!wish) {

                    if (wishInput) {

                        wishInput.focus();

                        wishInput.classList.add(
                            "wish-input-shake"
                        );

                        setTimeout(
                            () => {

                                wishInput.classList.remove(
                                    "wish-input-shake"
                                );

                            },
                            450
                        );
                    }

                    return;
                }


                /* -----------------------------------------
                   LOCK INPUT
                ----------------------------------------- */

                wishSubmit.disabled =
                    true;

                wishSubmit.classList.add(
                    "disabled"
                );

                if (wishInput) {

                    wishInput.disabled =
                        true;
                }


                /* -----------------------------------------
                   PUT WISH IN SHARE CARD
                ----------------------------------------- */

                if (wishCardText) {

                    wishCardText.textContent =
                        wish;
                }


                /* -----------------------------------------
                   SHOW RESPONSE
                ----------------------------------------- */

                if (wishResponse) {

                    wishResponse.classList.remove(
                        "hidden"
                    );
                }


                /* -----------------------------------------
                   SHOW SHARE BUTTON
                ----------------------------------------- */

                setTimeout(
                    () => {

                        if (wishShare) {

                            wishShare.classList.remove(
                                "hidden"
                            );
                        }

                    },
                    500
                );


                /* -----------------------------------------
                   SHOW CONTINUE
                ----------------------------------------- */

                setTimeout(
                    () => {

                        if (wishContinue) {

                            wishContinue.classList.remove(
                                "hidden"
                            );

                        }

                    },
                    900
                );
            }
        );
    }


    /* =====================================================
       SAVE / SHARE WISH CARD
       ===================================================== */

    if (wishShare) {

        wishShare.addEventListener(
            "click",
            async () => {

                if (!wishCardCapture) {
                    return;
                }

                const originalText =
                    wishShare.innerHTML;

                wishShare.disabled =
                    true;

                wishShare.innerHTML =
                    `Creating your wish card... <span>✨</span>`;


                try {

                    /* -------------------------------------
                       CHECK HTML2CANVAS
                    ------------------------------------- */

                    if (
                        typeof html2canvas ===
                        "undefined"
                    ) {

                        throw new Error(
                            "Screenshot library unavailable."
                        );
                    }


                    /* -------------------------------------
                       CREATE SCREENSHOT
                    ------------------------------------- */

                    const canvas =
                        await html2canvas(
                            wishCardCapture,
                            {
                                backgroundColor:
                                    "#fff4f8",

                                scale:
                                    Math.min(
                                        window.devicePixelRatio || 2,
                                        2
                                    ),

                                useCORS:
                                    true,

                                logging:
                                    false
                            }
                        );


                    /* -------------------------------------
                       CREATE PNG
                    ------------------------------------- */

                    const blob =
                        await new Promise(
                            (resolve) => {

                                canvas.toBlob(
                                    resolve,
                                    "image/png"
                                );

                            }
                        );


                    if (!blob) {

                        throw new Error(
                            "Could not create image."
                        );
                    }


                    const file =
                        new File(
                            [blob],
                            "my-christmas-wish.png",
                            {
                                type:
                                    "image/png"
                            }
                        );


                    /* -------------------------------------
                       MOBILE SHARE
                    ------------------------------------- */

                    if (
                        navigator.share &&
                        navigator.canShare &&
                        navigator.canShare({
                            files: [file]
                        })
                    ) {

                        await navigator.share({

                            title:
                                "My Christmas Wish 🎄",

                            text:
                                "My little Christmas wish ♡",

                            files: [file]

                        });

                        wishShare.innerHTML =
                            `Wish Card Shared ♡ <span>🎄</span>`;

                    }

                    /* -------------------------------------
                       DOWNLOAD FALLBACK
                    ------------------------------------- */

                    else {

                        const url =
                            URL.createObjectURL(
                                blob
                            );

                        const link =
                            document.createElement(
                                "a"
                            );

                        link.href =
                            url;

                        link.download =
                            "my-christmas-wish.png";

                        document.body.appendChild(
                            link
                        );

                        link.click();

                        link.remove();

                        URL.revokeObjectURL(
                            url
                        );

                        wishShare.innerHTML =
                            `Wish Card Saved ♡ <span>🎄</span>`;
                    }

                }

                catch (error) {

                    /* -------------------------------------
                       USER CLOSED SHARE MENU
                    ------------------------------------- */

                    if (
                        error &&
                        error.name ===
                        "AbortError"
                    ) {

                        wishShare.innerHTML =
                            originalText;

                    }

                    else {

                        console.error(
                            "Wish card error:",
                            error
                        );

                        wishShare.innerHTML =
                            `Save Wish Card <span>💾</span>`;
                    }
                }


                /* -----------------------------------------
                   RE-ENABLE BUTTON
                ----------------------------------------- */

                setTimeout(
                    () => {

                        wishShare.disabled =
                            false;

                    },
                    800
                );
            }
        );
    }


    /* =====================================================
   CHRISTMAS WISH → FINAL BOUQUET
===================================================== */

const finalBouquet =
    document.getElementById("final-bouquet");

const bouquetContinue =
    document.getElementById("bouquet-continue");


if (wishContinue) {

    wishContinue.addEventListener(
        "click",
        () => {

            wishContinue.classList.add(
                "bloom-active"
            );

            setTimeout(
                () => {

                    if (finalBouquet) {

                        finalBouquet.classList.remove(
                            "hidden"
                        );

                        finalBouquet.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                    wishContinue.classList.remove(
                        "bloom-active"
                    );

                },
                500
            );

        }
    );

}


/* =====================================================
   FINAL BOUQUET → MEMORY GARDEN
===================================================== */

if (bouquetContinue) {

    bouquetContinue.addEventListener(
        "click",
        () => {

            bouquetContinue.classList.add(
                "bloom-active"
            );

            setTimeout(
                () => {

                    if (memoryGarden) {

                        memoryGarden.classList.remove(
                            "hidden"
                        );

                        memoryGarden.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                    bouquetContinue.classList.remove(
                        "bloom-active"
                    );

                },
                500
            );

        }
    );

}

    /* =====================================================
       MEMORY GARDEN → VOICE NOTE
       ===================================================== */

    if (gardenContinue) {

        gardenContinue.addEventListener(
            "click",
            () => {

                gardenContinue.classList.add(
                    "bloom-active"
                );

                setTimeout(
                    () => {

                        if (voiceSection) {

                            voiceSection.classList.remove(
                                "hidden"
                            );

                            voiceSection.scrollIntoView({
                                behavior: "smooth",
                                block: "center"
                            });
                        }

                        gardenContinue.classList.remove(
                            "bloom-active"
                        );

                    },
                    500
                );
            }
        );
    }


    /* =========================================================
   TIME FORMAT
========================================================= */

function formatVoiceTime(seconds) {

    if (
        !Number.isFinite(seconds) ||
        seconds < 0
    ) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60)
            .toString()
            .padStart(2, "0");

    return `${minutes}:${remainingSeconds}`;
}


/* =========================================================
   LOAD RECORDING
========================================================= */

function loadVoiceRecording(
    index,
    autoPlay = false
) {

    if (
        !voiceAudio ||
        !voiceRecordings[index]
    ) {
        return;
    }

    const recording =
        voiceRecordings[index];

    currentVoiceIndex = index;

    voiceAudio.pause();

    voiceAudio.src =
        recording.file;

    voiceAudio.load();


    if (voiceNumber) {

        voiceNumber.textContent =
            `Recording ${index + 1} of ${voiceRecordings.length}`;

    }


    if (voiceTitle) {

        voiceTitle.textContent =
            recording.title;

    }


    if (voiceDescription) {

        voiceDescription.textContent =
            recording.description;

    }


    if (voiceTime) {

        voiceTime.textContent =
            "0:00";

    }


    if (voiceDuration) {

        voiceDuration.textContent =
            "0:00";

    }


    if (voiceProgressBar) {

        voiceProgressBar.style.width =
            "0%";

    }


    if (voiceStatus) {

        voiceStatus.textContent =
            index === voiceRecordings.length - 1
                ? "The last recording ♡"
                : "Tap play when you're ready ♡";

    }


    if (voicePlayButton) {

        voicePlayButton.textContent =
            "▶";

    }


    if (playIcon) {

        playIcon.textContent =
            "▶";

    }


    if (voicePlayer) {

        voicePlayer.classList.remove(
            "playing"
        );

    }


    if (autoPlay) {

        voiceAudio
            .play()
            .catch(error => {

                console.error(
                    "Voice playback error:",
                    error
                );

            });

    }

}


/* =========================================================
   PLAY / PAUSE
========================================================= */

async function toggleVoicePlayback() {

    if (!voiceAudio) {
        return;
    }

    try {

        if (voiceAudio.paused) {

            await voiceAudio.play();

        } else {

            voiceAudio.pause();

        }

    }
    catch (error) {

        console.error(
            "Voice playback error:",
            error
        );

        if (voiceStatus) {

            voiceStatus.textContent =
                "Audio unavailable.";

        }

    }

}


if (voicePlayButton) {

    voicePlayButton.addEventListener(
        "click",
        toggleVoicePlayback
    );

}


if (voicePlayer) {

    voicePlayer.addEventListener(
        "click",
        event => {

            if (
                event.target.closest(
                    "button"
                )
            ) {
                return;
            }

            if (
                event.target.closest(
                    ".voice-progress-track"
                )
            ) {
                return;
            }

            toggleVoicePlayback();

        }
    );

}


/* =========================================================
   PLAY STATE
========================================================= */

if (voiceAudio) {

    voiceAudio.addEventListener(
        "play",
        () => {

            if (voicePlayer) {

                voicePlayer.classList.add(
                    "playing"
                );

            }

            if (playIcon) {

                playIcon.textContent =
                    "❚❚";

            }

            if (voicePlayButton) {

                voicePlayButton.textContent =
                    "❚❚";

            }

            if (voiceStatus) {

                voiceStatus.textContent =
                    "Playing... ♡";

            }

        }
    );


    voiceAudio.addEventListener(
        "pause",
        () => {

            if (voicePlayer) {

                voicePlayer.classList.remove(
                    "playing"
                );

            }

            if (playIcon) {

                playIcon.textContent =
                    "▶";

            }

            if (voicePlayButton) {

                voicePlayButton.textContent =
                    "▶";

            }

        }
    );


    voiceAudio.addEventListener(
        "timeupdate",
        () => {

            const currentTime =
                voiceAudio.currentTime;

            const duration =
                voiceAudio.duration;

            if (voiceTime) {

                voiceTime.textContent =
                    formatVoiceTime(
                        currentTime
                    );

            }

            if (
                voiceProgressBar &&
                Number.isFinite(duration) &&
                duration > 0
            ) {

                const percentage =
                    (currentTime / duration) * 100;

                voiceProgressBar.style.width =
                    `${percentage}%`;

            }

        }
    );


    voiceAudio.addEventListener(
        "loadedmetadata",
        () => {

            if (voiceDuration) {

                voiceDuration.textContent =
                    formatVoiceTime(
                        voiceAudio.duration
                    );

            }

        }
    );


    /* =====================================================
       AUTOMATICALLY PLAY NEXT RECORDING
    ===================================================== */

    voiceAudio.addEventListener(
        "ended",
        () => {

            if (currentVoiceIndex <
                voiceRecordings.length - 1
            ) {

                loadVoiceRecording(
                    currentVoiceIndex + 1,
                    true
                );

            } else {

                /* =========================================
                   ALL 7 RECORDINGS FINISHED
                ========================================= */

                if (voicePlayer) {

                    voicePlayer.classList.remove(
                        "playing"
                    );

                }

                if (playIcon) {

                    playIcon.textContent =
                        "▶";

                }

                if (voicePlayButton) {

                    voicePlayButton.textContent =
                        "▶";

                }

                if (voiceStatus) {

                    voiceStatus.textContent =
                        "You made it to the end. ♡";

                }

                if (voiceTime) {

                    voiceTime.textContent =
                        formatVoiceTime(
                            voiceAudio.duration
                        );

                }

                if (voiceProgressBar) {

                    voiceProgressBar.style.width =
                        "100%";

                }

                /*
                 * Reveal the final button
                 */

                if (goodbyeButton) {

                    goodbyeButton.classList.remove(
                        "hidden"
                    );

                }

            }

        }
    );


    /* =====================================================
       AUDIO ERROR
    ===================================================== */

    voiceAudio.addEventListener(
        "error",
        () => {

            console.error(
                "Voice audio could not be loaded:",
                voiceRecordings[currentVoiceIndex]
            );

            if (playIcon) {

                playIcon.textContent =
                    "⚠";

            }

            if (voicePlayButton) {

                voicePlayButton.textContent =
                    "⚠";

            }

            if (voiceStatus) {

                voiceStatus.textContent =
                    "This recording could not be loaded.";

            }

        }
    );

}


/* =========================================================
   PREVIOUS RECORDING
========================================================= */

if (voicePrevious) {

    voicePrevious.addEventListener(
        "click",
        () => {

            if (
                currentVoiceIndex > 0
            ) {

                loadVoiceRecording(
                    currentVoiceIndex - 1
                );

            }

        }
    );

}


/* =========================================================
   NEXT RECORDING
========================================================= */

if (voiceNext) {

    voiceNext.addEventListener(
        "click",
        () => {

            if (
                currentVoiceIndex <
                voiceRecordings.length - 1
            ) {

                loadVoiceRecording(
                    currentVoiceIndex + 1
                );

            }

        }
    );

}


/* =========================================================
   CLICK PROGRESS BAR TO SEEK
========================================================= */

if (
    voiceProgressTrack &&
    voiceAudio
) {

    voiceProgressTrack.addEventListener(
        "click",
        event => {

            if (
                !Number.isFinite(
                    voiceAudio.duration
                ) ||
                voiceAudio.duration <= 0
            ) {
                return;
            }

            const rect =
                voiceProgressTrack.getBoundingClientRect();

            const clickPosition =
                event.clientX - rect.left;

            const percentage =
                Math.max(
                    0,
                    Math.min(
                        1,
                        clickPosition /
                        rect.width
                    )
                );

            voiceAudio.currentTime =
                percentage *
                voiceAudio.duration;

        }
    );

}


/* =========================================================
   INITIAL RECORDING
========================================================= */

if (voiceAudio) {

    loadVoiceRecording(0);

}

/* =========================================================
   GOODBYE BUTTON
========================================================= */

if (goodbyeButton) {

    goodbyeButton.addEventListener(
        "click",
        (event) => {

            event.preventDefault();
            event.stopPropagation();

            goodbyeButton.classList.add(
                "bloom-active"
            );

            setTimeout(
                () => {

                    if (goodbyeSection) {

                        goodbyeSection.classList.remove(
                            "hidden"
                        );

                        goodbyeSection.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    }

                    goodbyeButton.classList.remove(
                        "bloom-active"
                    );

                },
                500
            );

        }
    );

}

    /* =====================================================
       DEBUG
       ===================================================== */

    document
        .querySelectorAll(
            ".magic-button, .next-button"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "mouseenter",
                    () => {

                        console.log(
                            "MOUSE ENTER:",
                            button.id ||
                            button.className
                        );

                    }
                );

                button.addEventListener(
                    "mouseleave",
                    () => {

                        console.log(
                            "MOUSE LEAVE:",
                            button.id ||
                            button.className
                        );

                    }
                );
            }
        );


    /* =====================================================
       INITIALIZE
       ===================================================== */

    if (roseBouquet) {

        roseBouquet.classList.add(
            "hidden"
        );

        roseBouquet.classList.remove(
            "bloomed"
        );
    }

    buildLetter();

});