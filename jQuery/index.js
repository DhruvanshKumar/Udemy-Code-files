$("h1").on("mouseover", function(){
    $("h1").addClass("demo");
    setTimeout(function(){
        $("h1").removeClass("demo");
    },150);
})