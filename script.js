const form = document.getElementById('search-form');
const input = document.getElementById('word-input');
const results = document.getElementById('results-section');
const error = document.getElementById('error');

let audioElement = null;

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const word = input.value.trim();

    if (!word) {
        results.innerHTML = "<p style='color: #d63384;'>Please enter a word to search.</p>";
        return;
    }

    results.innerHTML = "<p style='color: #8b7d85;'>Searching...</p>";
    error.textContent = '';

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

        if (!response.ok) {
            throw new Error('Word not found. Please check your spelling.');
        }

        const data = await response.json();
        renderResults(data[0]);
    } catch (err) {
        results.innerHTML = `<p style="color: #e63946;"><strong>Error:</strong> ${err.message}</p>`;
    }
});

function renderResults(data) {
    const meaning = data.meanings[0];
    const firstDefinition = meaning.definitions[0];

    const definition = firstDefinition.definition || 'No definition available.';
    const example = firstDefinition.example
        ? `<p class="example"><em>Example: "${firstDefinition.example}"</em></p>`
        : '<p class="example"><em>No example available.</em></p>';

    const phonetic = data.phonetic || 'Not available';
    const partOfSpeechText = meaning.partOfSpeech;

    const audioEntry = data.phonetics?.find(item => item.audio);
    const audioSection = audioEntry?.audio
        ? `<div class="audio-player"><audio id="audio" controls preload="metadata" src="${audioEntry.audio}"></audio></div>`
        : '';

    results.innerHTML = `
        <div class="word-header">
            <h3>${data.word.toUpperCase()}</h3>
        </div>
        <div class="word-details">
            <p class="pronunciation">Pronunciation: ${phonetic}</p>
            <p class="part-of-speech">Part of Speech: ${partOfSpeechText}</p>
            ${audioSection}
        </div>
        <div class="word-content">
            <p><strong>Part of Speech:</strong> ${partOfSpeechText}</p>
            <p><strong>Definition:</strong> ${definition}</p>
            ${example}
        </div>
    `;
}