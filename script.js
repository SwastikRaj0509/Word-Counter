function countText() {
    let text = document.getElementById("textInput").value;

    // Character count
    document.getElementById("charCount").innerText = text.length;

    // Word count
    let words = text.trim().split(/\s+/);
    document.getElementById("wordCount").innerText =
        text.trim() === "" ? 0 : words.length;

    // Sentence count
    let sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    document.getElementById("sentenceCount").innerText = sentences.length;
}