
function Files() {
    const handlFun = async () => {
        const handle = await window.showSaveFilePicker();
        const writable = await handle.createWritable();
        
        await writable.write('your content');
        await writable.close();

    }

    const blue = () => {
        navigator.bluetooth.requestDevice({
            filters: [{services: ['battery_service']}]
        });
    }


    const speech = () => {
        const recognition = new webkitSpeechRecognition();

        recognition.onresult = (event) => {
            console.log(event.results[0][0].transcript);
        }

        recognition.start();
    }
  return (
    <div>
        <button onClick={handlFun}>open file explorer</button>
        <button onClick={blue}>bluetooth</button>


        <button onClick={speech}> on text speech recognition</button>
    </div>
  )
}

export default Files