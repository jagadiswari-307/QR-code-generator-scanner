function generateQR() {
    let text = document.getElementById("qrText").value;
    let qrImage = document.getElementById("qrImage");

    if(text.length > 0){
        qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data="
        + encodeURIComponent(text);
    }
}

document.getElementById("qrFile").addEventListener("change", function(event){

    const file = event.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(){
        const img = new Image();

        img.onload = function(){

            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img,0,0);

            const imageData = ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );

            const code = jsQR(
                imageData.data,
                imageData.width,
                imageData.height
            );

            document.getElementById("result").innerText =
                code ? "Result: " + code.data : "No QR code found";
        };

        img.src = reader.result;
    };

    reader.readAsDataURL(file);
});