$("#ai_assistant").click(() => {
    console.log("click")
    $("#ai_assistant .logo").toggleClass("active");
    $("#ai_assistant .chat-container").toggleClass("active");
});