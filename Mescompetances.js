
function competencesse(Id){
    var image;
    if(Id == "Organisée"){
        image="orga.jpg";
    }
    else if (Id == "Rigoureuse"){
        image="rigou.jpg";
    }
    else if (Id == "Travailde"){
        image="TDEQ.jpg";
    }
    else if (Id == "Flexible"){
        image="flexible.jpg";
    }
    document.getElementById("monImage1").src=image;
}



function competencesI(Id){
    var image;
    if(Id == "Word/Excel"){
        image="WE.jpg";
    }
    else if (Id == "Langage C"){
        image="LC.jpg";
    }
    else if (Id == "Python"){
        image="Python.jpg";
    }
    else if (Id == "HTML/CSS"){
        image="HC.jpg";
    }
    document.getElementById("monImage2").src=image;
}




function competencesl(Id){
    var image;
    if(Id == "Allemand"){
        image="all.jpg";
    }
    else if (Id == "Anglais"){
        image="ang.jpg";
    }
    document.getElementById("monImage3").src=image;
}