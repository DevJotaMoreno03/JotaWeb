function downloadPDF() {
    const element = document.querySelector('.container-lg');

    const opt = {
        margin: [2,0.1, 1 , 5],  // [arriba, izquierda, abajo, derecha] en mm
        filename: 'Hoja_de_Vida_Juan_Moreno.pdf',
        image: { type: 'jpeg', quality: 1.00 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: false,
            scrollY: 0
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait'
        }
    };

    html2pdf().set(opt).from(element).save();
}