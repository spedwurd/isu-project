captions={"independence": "Mia Wasikowska in the 2011 film Jane Eyre", "sacrifice": "Monro S. Orr's 1921 illustration of Bertha Mason from Jane Eyre", "authenticity": "A film still from the 2011 film Jane Eyre"}

function reveal(p){
    document.getElementById('independence').style.display='none';
    document.getElementById('sacrifice').style.display='none';
    document.getElementById('authenticity').style.display='none';

    document.getElementById(p).style.display='block';
    document.getElementById('main-image').src=`assets/${p}.png`;
    document.getElementById('image-caption').innerHTML=captions[p];
}
