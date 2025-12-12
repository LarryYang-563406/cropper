<script setup lang="ts">
import Cropper from 'cropperjs';
import 'cropperjs';
import {onMounted, ref} from 'vue'

// import {
//   // Constants
//   DEFAULT_TEMPLATE,

//   // Elements
//   CropperElement,
//   CropperCanvas,
//   CropperImage,
//   CropperShade,
//   CropperHandle,
//   CropperSelection,
//   CropperGrid,
//   CropperCrosshair,
//   CropperViewer,
// } from 'cropperjs';




const imageSrc = ref<string>('')


onMounted(()=>{

})


// 傳src path給Image Object
function uploadFile(event: Event){
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const file = target.files[0]

    // Create a temporary object URL for the file
    const url = URL.createObjectURL(file);

    imageSrc.value = url

    target.value = ""
  }
} 

function takeImage() {
  const srcInputElement = document.querySelector('#srcInput') as HTMLInputElement;
  if (!srcInputElement) return;

  // Trigger file selection
  srcInputElement.click();

}

</script>

<template>
    <div>
        <cropper-canvas background>
            <cropper-image id="image2" :src="imageSrc" alt="Picture" rotatable scalable skewable translatable></cropper-image>
            <cropper-shade hidden></cropper-shade>
            <cropper-handle action="select" plain></cropper-handle>
            <cropper-selection initial-coverage="0.5" movable resizable>
                <cropper-grid role="grid" covered></cropper-grid>
                <cropper-crosshair centered></cropper-crosshair>
                <cropper-handle action="move" theme-color="rgba(255, 255, 255, 0.35)"></cropper-handle>
                <cropper-handle action="n-resize"></cropper-handle>
                <cropper-handle action="e-resize"></cropper-handle>
                <cropper-handle action="s-resize"></cropper-handle>
                <cropper-handle action="w-resize"></cropper-handle>
                <cropper-handle action="ne-resize"></cropper-handle>
                <cropper-handle action="nw-resize"></cropper-handle>
                <cropper-handle action="se-resize"></cropper-handle>
                <cropper-handle action="sw-resize"></cropper-handle>
            </cropper-selection>
        </cropper-canvas>
        
        <button @click="takeImage()">讀取圖檔</button>
        <input id="srcInput" type="file" style="display: none;" @change="uploadFile($event)"/>
    </div>
</template>
