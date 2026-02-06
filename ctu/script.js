
    const title = document.getElementById("title");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const finalYes = document.getElementById("finalYes");
    const resetBtn = document.getElementById("resetBtn");
    const message = document.getElementById("message");
    const warning = document.getElementById("warning");
    const dangerText = document.getElementById("dangerText");
    const buttons = document.getElementById("buttons");
    const card = document.getElementById("card");
    const imageBox = document.getElementById("imageBox");
    const cat=document.getElementById("cat");

    const noTexts = [
      "No 🙈", "Kyu? 😐", "Really sure? 😶", "Think again 🤨", "Still no? 😕",
      "KYU 😬", "Seriously? 😟", "Don’t do this 😭", "I’m begging 🥺", "Okay… final 😵"
    ];//add more if you want to increase more no clicking attempts

    let noCount = 0;
    let rainInterval = null;

    /* TYPEWRITER */
    function typeText(el, text, speed = 55) {
      el.textContent = "";
      let i = 0;
      const t = setInterval(() => {
        el.textContent += text[i++];
        if (i >= text.length) clearInterval(t);
      }, speed);
    }

    /* INITIAL */
    typeText(title, "Will you be my Valentine? 💘");

    /* NO CLICK */
    noBtn.onclick = () => {
      if (noCount < 10) {//change 10 to make no unclickable i.e no of attempts
        noBtn.textContent = noTexts[noCount];
        noCount++;
        yesBtn.style.transform = `scale(${1 + noCount * 0.2})`;//change 0.2 for increasing size of yes button 
      } else {
        buttons.style.display = "none";
        warning.style.display = "block";
        cat.style.display='none';
        typeText(dangerText, "Warning message here", 80);//warning
      }
    };

    /* YES */
    function yesAction() {
      title.style.display = "none";
      buttons.style.display = "none";
      warning.style.display = "none";
      cat.style.display="none"
      imageBox.style.display = "block";
      card.classList.add("zoom");

      document.body.classList.add("shake");
      setTimeout(() => document.body.classList.remove("shake"), 500);

      startHeartRain();

      setTimeout(() => {
        message.style.display = "block";
        typeText(
          message,
          "Write your message here!",//last message
          55
        );
        resetBtn.style.display = "inline-block";
      }, 1400);
    }

    yesBtn.onclick = yesAction;
    finalYes.onclick = yesAction;

    /* HEART RAIN */
    function startHeartRain() {
      const wrap = document.createElement("div");
      wrap.className = "heart-rain";
      document.body.appendChild(wrap);

      rainInterval = setInterval(() => {
        for (let i = 0; i < 10; i++) {//increase decrease no. of hearts by canging condition i<num 
          const h = document.createElement("div");
          h.className = "rain-heart";
          h.innerHTML = "💖";
          h.style.left = Math.random() * 100 + "vw";
          h.style.fontSize = (18 + Math.random() * 26) + "px";
          h.style.animationDuration = (2 + Math.random() * 2) + "s";
          wrap.appendChild(h);
        }
      }, 300);
    }

    /* START AGAIN (FULL RESET) */
    resetBtn.onclick = () => location.reload();