<template>
  <div class="container">
    <div class="menu-button">
      <button @click="takeImage">讀取圖檔</button>
      <input id="srcInput" type="file" style="display: none" @change="uploadFile" />
      <button @click="exportCanvas">輸出畫布</button>
      <button @click="exportSelection">輸出裁切圖檔</button>
      <button @click="rotateImage(90)">旋轉90度</button>
      <button @click="skewImage(1, 0)">傾斜X</button>
      <button @click="skewImage(0, 1)">傾斜Y</button>
    </div>

    <div>
      <img ref="imageRef" :src="imageSrc" alt="Picture" />
    </div>

    <div ref="previewContainer"></div>
  </div>
</template>

<script lang="ts">
import { ref, nextTick } from 'vue';
import Cropper from 'cropperjs';
// import * as Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';

export default {
  setup() {
    const imageRef = ref<HTMLImageElement | null>(null);
    const previewContainer = ref<HTMLElement | null>(null);
    const cropper = ref<Cropper | null>(null);
    const imageSrc = ref('');
    const skewX = ref(0);
    const skewY = ref(0);

    const takeImage = () => {
      const input = document.querySelector('#srcInput') as HTMLInputElement;
      input?.click();
    };

    const uploadFile = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (!target.files || !target.files[0]) return;
      const url = URL.createObjectURL(target.files[0]);
      imageSrc.value = url;

      // reinitialize Cropper after image loads
      nextTick(() => {
        if (!imageRef.value) return;
        if (cropper.value) cropper.value.destroy();

        // Use correct typing for options
        const options: Partial<Cropper.Options> = {
          viewMode: 1,
          autoCrop: true,
          autoCropArea: 1,
          movable: true,
          zoomable: true,
          scalable: false,
          cropBoxResizable: true,
          minCropBoxWidth: 50,
          minCropBoxHeight: 50,
        };

        cropper.value = new Cropper(imageRef.value, options);
      });

      target.value = '';
    };

    const exportCanvas = () => {
      if (!cropper.value || !previewContainer.value) return;
      const canvas = cropper.value.getCroppedCanvas();
      previewContainer.value.innerHTML = '';
      previewContainer.value.appendChild(canvas);
    };

    const exportSelection = () => {
      exportCanvas(); // same as exportCanvas()
    };

    const rotateImage = (angle: number) => {
      cropper.value?.rotate(angle);
    };

    const skewImage = (x = 0, y = 0) => {
      skewX.value += x;
      skewY.value += y;
      if (imageRef.value) {
        imageRef.value.style.transform = `skew(${skewX.value}deg, ${skewY.value}deg)`;
      }
    };

    return {
      imageRef,
      previewContainer,
      imageSrc,
      takeImage,
      uploadFile,
      exportCanvas,
      exportSelection,
      rotateImage,
      skewImage,
    };
  },
};
</script>

<style scoped>
.container {
  width: 100%;
}
.menu-button {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 1rem;
}
img {
  max-width: 100%;
  display: block;
}
</style>
