function showLoader() {
  // alert("Loading");
  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("learn").classList.add("hidden");
}

function hideLoader() {
  // alert("Loading complete");
  document.getElementById("loader").classList.add("hidden");
  document.getElementById("learn").classList.remove("hidden");
}

document.getElementById("login_btn").addEventListener("click", (e) => {
  e.preventDefault();
  const loginName = document.getElementById("login_name");
  const name = loginName.value.trim();
  loginCode = document.getElementById("login_code").value;
  convertedCode = parseInt(loginCode);

  if (name === "") {
    Swal.fire({
      title: "Hello!",
      text: "Please enter your name",
      icon: "error",
      showClass: {
        popup: `
          animate__animated
          animate__fadeInUp
          animate__faster
        `
      },
      hideClass: {
        popup: `
          animate__animated
          animate__fadeOutDown
          animate__faster
        `
      }
    });
  } else if (loginCode === "") {
    Swal.fire({
      title: "Hello!",
      text: "Please enter your Login Code",
      icon: "error",
      showClass: {
        popup: `
          animate__animated
          animate__fadeInUp
          animate__faster
        `
      },
      hideClass: {
        popup: `
          animate__animated
          animate__fadeOutDown
          animate__faster
        `
      }
    });
  } else if (convertedCode === 123456) {
    Swal.fire({
      title: "Good job!",
      text: "Login successfully",
      icon: "success",
      showClass: {
        popup: `
          animate__animated
          animate__fadeInUp
          animate__faster
        `
      },
      hideClass: {
        popup: `
          animate__animated
          animate__fadeOutDown
          animate__faster
        `
      }
    });
    document.getElementById("header").classList.remove("hidden");
    document.getElementById("learn").classList.remove("hidden");
    document.getElementById("faq").classList.remove("hidden");
    document.getElementById("banner").classList.add("hidden");
  } else {
    Swal.fire({
      title: "Oops!",
      text: "Invalid login code. Please try again.",
      icon: "error",
      showClass: {
        popup: `
          animate__animated
          animate__fadeInUp
          animate__faster
        `
      },
      hideClass: {
        popup: `
          animate__animated
          animate__fadeOutDown
          animate__faster
        `
      }
    });
  }
});

document.getElementById("logout_btn").addEventListener("click", (e) => {
  e.preventDefault();
  Swal.fire({
    title: "Goodbye!",
    text: "You have successfully logged out",
    icon: "success",
    showClass: {
      popup: `
        animate__animated
        animate__fadeInUp
        animate__faster
      `
    },
    hideClass: {
      popup: `
        animate__animated
        animate__fadeOutDown
        animate__faster
      `
    }
  });
  document.getElementById("header").classList.add("hidden");
  document.getElementById("learn").classList.add("hidden");
  document.getElementById("faq").classList.add("hidden");
  document.getElementById("banner").classList.remove("hidden");
});

loadButtons();


function removeActiveClass() {
  const activeButtons = document.getElementsByClassName("active");

  for (let actButton of activeButtons) {
    actButton.classList.remove("active");
  }
}

function loadButtons() {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json()
      .then((data) => displayButtons(data.data))
    );
}

function displayButtons(arrayOfButtons) {
  const buttonContainer = document.getElementById("button_container");

  for (let button of arrayOfButtons) {
    const buttonElement = document.createElement("div");
    buttonElement.innerHTML = `
    <button id="btn_${button.level_no}" onclick="loadLessons(${button.level_no})" class="btn btn-outline btn-outline text-[#422bd4] btn-sm font_poppins font-semibold hover:bg-[#422BD4] hover:text-white active:bg-[#422BD4] active:text-white" >
      <i class="fa-solid fa-book-open fa-1x mt-[2px]"></i>
          Lesson -${button.level_no}
    </button>
    `;
    buttonContainer.appendChild(buttonElement);
  }
}

function loadLessons(id) {
  showLoader();
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url).then((response) => response.json())
    .then((data) => {
      removeActiveClass();
      const clickedButton = document.getElementById(`btn_${id}`);
      clickedButton.classList.add("active");
      displayLessons(data.data);
    });
};

function displayLessons(lessons) {
  document.getElementById("select_lesson").classList.add("hidden")
  document.getElementById("lesson_div_container").classList.remove("hidden");

  if (lessons.length === 0) {
    document.getElementById("lesson_div_container").classList.add("hidden");
    document.getElementById("no_lesson").classList.remove("hidden");
    hideLoader();
    return;
  }

  document.getElementById("no_lesson").classList.add("hidden");
  const lessonContainer = document.getElementById("lesson_div");
  lessonContainer.innerHTML = "";

  for (let lesson of lessons) {
    const lessonCard = document.createElement("div");
    lessonCard.classList.add("bg-[#FFFFFFE6]", "p-6", "rounded-xl");

    let meaningDisplay = lesson.meaning;
    if (lesson.meaning === null || lesson.meaning === undefined) {
      meaningDisplay = "অর্থ খুঁজে পাওয়া যায় নি";
    }

    lessonCard.innerHTML = `
      <div>
        <h4 class="font_inter font-bold text-[28px] text-center">${lesson.word}</h4>
        <p class="font_inter font-medium text-lg text-center my-2">Meaning / Pronunciation</p>
        <p class="font_tirobangla font-medium text-2xl text-center">"${meaningDisplay} / ${lesson.pronunciation}"</p>
      </div>
      <div class="flex justify-between mt-8">
        <i onclick="loadLessonDetails('${lesson.id}')" class="fa-solid fa-circle-info fa-1x mt-[2px]"></i>
        <i class="fa-solid fa-volume-high fa-1x mt-[2px]"></i>
      </div>
    `;
    lessonContainer.appendChild(lessonCard);
  }
  hideLoader();
};

function loadLessonDetails(lessonId) {
  const url = `https://openapi.programming-hero.com/api/word/${lessonId}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      displayLessonDetails(data.data);
    });
}

function displayLessonDetails(lesson) {
  let meaningDisplay = lesson.meaning;
  if (lesson.meaning === null || lesson.meaning === undefined) {
    meaningDisplay = "অর্থ খুঁজে পাওয়া যায় নি";
  }

  document.getElementById("lesson_details").showModal();
  const detailsContainer = document.getElementById("modal_container");

  let synonyms = '';
  let arrayOfSynonyms = lesson.synonyms
  if (arrayOfSynonyms && arrayOfSynonyms.length > 0) {
    for (let synonym of arrayOfSynonyms) {
      synonyms += `<button class="btn bg-[#EDF7FF] border border-[#D7E4EF] font_poppins text-xl">${synonym}</button> `;
    }
  } else {
    synonyms = ""
  }

  detailsContainer.innerHTML = `
      <h3 class="font_poppins text-4xl font-semibold">${lesson.word} (<i class="fa-solid fa-microphone"></i> : ${lesson.pronunciation})</h3>
        <p class="font_poppins text-2xl font-semibold pt-8 pb-2">Meaning</p>
        <p class="font_tarunya text-2xl font-medium">${meaningDisplay}</p>
        <p class="font_poppins text-2xl font-semibold pt-8 pb-2">Example</p>
        <p class="font_poppins text-2xl">${lesson.sentence}</p>
        <p class="font_tarunya text-2xl font-medium pt-8 pb-3"">সমার্থক শব্দ গুলো</p>
        <div>
          ${synonyms}
      </div>
  `;
}

window.addEventListener('load', function() {
  document.getElementById('loader').style.display = 'none';
  document.getElementById('content').classList.remove('hidden');
});