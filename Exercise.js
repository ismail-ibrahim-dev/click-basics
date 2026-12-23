let count = 0;
const countEl = document.getElementById("count");
function render() {
    countEl.textContent = count;
}
function increase() {
    count = count + 1;
    render();
}
function decrease() {
    count = count - 1;
    render();
}
function reset() {
    count = 0;
    render();
}
