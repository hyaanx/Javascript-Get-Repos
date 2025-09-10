const input = document.querySelector(".repos input");
const button = document.querySelector(".get-button");
const reposData = document.querySelector(".show-data");
let linkOrName;
let visitLink;

button.onclick = function () {
  let name;

  if (input.value.startsWith("https://api.github.com/users/")) {
    linkOrName = input.value;
    let parts = linkOrName.split("/");
    name = parts[4];
  } else if (input.value.startsWith("https://github.com/")) {
    let parts = input.value.split("/");
    name = parts[3];
    linkOrName = `https://api.github.com/users/${name}/repos`;
  } else {
    name = input.value;
    linkOrName = `https://api.github.com/users/${name}/repos`;
  }

  visitLink = `https://github.com/${name}/`;

  getRepos();
};

function getRepos() {
  if (input.value === "") {
    reposData.innerHTML = "<span>Please Write Github Username.</span>";
    reposData.style.color = "red";
    input.style.borderColor = "red";
    setTimeout(() => {
      input.style.borderColor = "#e5e7eb";
    }, 2000);
  } else {
    fetch(linkOrName)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        reposData.innerHTML = "";
        reposData.style.color = "black";

        data.forEach((data) => {
          let mainDiv = document.createElement("div");
          let repoName = document.createTextNode(data.name);
          mainDiv.appendChild(repoName);

          //   Create Repo Url
          let Url = document.createElement("a");
          let UrlText = document.createTextNode("Visit");
          Url.appendChild(UrlText);
          Url.href = `${visitLink}/${data.name}`;
          Url.setAttribute("target", "_blank");
          mainDiv.appendChild(Url);
          //   Repo Url Done

          //   Create Stars Span
          let starsSpan = document.createElement("span");
          let starsText = document.createTextNode(
            `stars ${data.stargazers_count}`
          );
          starsSpan.appendChild(starsText);
          mainDiv.appendChild(starsSpan);

          mainDiv.className = `repo-box`;
          //   Append to The Main Div
          reposData.appendChild(mainDiv);
        });

      })
      .catch((error) => {
        console.error("Fetch error:", error);
        reposData.innerHTML = "User not found or has no public repositories.";
      });
  }
}
