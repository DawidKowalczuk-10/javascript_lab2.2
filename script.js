(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')
  const popup = document.getElementById('popup')

  function showPopup() {
    popup.classList.remove('hidden');
  }

  function hidePopup() {
    popup.classList.add('hidden');
  }

  example.addEventListener("click", function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function () {
    showPopup();

    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(posts => {
        setTimeout(() => {
        hidePopup();
        console.log(posts);

        let html = '<ul>';
        posts.forEach(post => {
          html += `<li><strong>${post.title}</strong><br>${post.body}</li>`;
        });
        html += '</ul>';

        answer.innerHTML = html;
      }, 1500);
      })
      .catch(err => {
        hidePopup();
        console.error(err);
        answer.innerHTML = '<p>Błąd podczas pobierania danych.</p>';
      });
  });

  cw2.addEventListener("click", function () {
    answer.innerHTML = "<p><em>Loading single post...</em></p>";

    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => response.json())
      .then(post => {
        console.log(post);

        let html = `
          <div style="border:1px solid #ccc; padding:10px; border-radius:8px; max-width:600px;">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
          </div>
        `;

        answer.innerHTML = html;
      })
      .catch(err => {
        console.error(err);
        answer.innerHTML = '<p style="color:red;">Nie udało się pobrać posta.</p>';
      });
  });

  cw3.addEventListener("click", function () {
    answer.innerHTML = "<p><em>Processing...</em></p>";

    const newPost = {
      title: 'Nowy post testowy',
      body: 'To jest przykładowa treść POST.',
      userId: 1
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8'
      },
      body: JSON.stringify(newPost)
    })
      .then(response => response.json())
      .then(data => {
        console.log('Odpowiedź serwera:', data);
        answer.innerHTML = `<p>Dodano nowy post o ID = <strong>${data.id}</strong></p>`;
      })
      .catch(err => {
        console.error(err);
        answer.innerHTML = '<p style="color:red;">Nie udało się dodać posta.</p>';
      });
  });

})();