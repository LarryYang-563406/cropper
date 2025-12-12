<template>
  <div class="container">
    <div class="manu-button">
      <button @click="takeImage()">讀取圖檔2</button>
      <input id="srcInput" type="file" style="display: none" @change="uploadFile($event)" />
      <button @click="exportCanvas()">輸出畫布</button>
      <button @click="exportSelection()">輸出裁切圖檔</button>
      <button @click="imageRotate(90)">旋轉90度</button>
      <button @click="imageSkew(1, 0)">傾斜10</button>
      <button @click="imageSkew(-1, 0)">傾斜-10</button>
      <!-- <button @click="imageSkew(0, 1)">傾斜01</button>
      <button @click="imageSkew(0, -1)">傾斜0-1</button> -->
      <button @click="imageSkew(1, 1)">傾斜11</button>
      <button @click="imageSkew(-1, -1)">傾斜11</button>
      <button @click="trapezoid(-10, 'top')">梯形上窄</button>
      <button @click="trapezoid(-10, 'bottom')">梯形下窄</button>
      <button @click="trapezoid(-10, 'left')">梯形左窄</button>
      <button @click="trapezoid(-10, 'right')">梯形右窄</button>
    </div>

    <div>
      <div class="cropper-container" />
    </div>
  </div>
  <div>
    <div ref="previewContainer"></div>
  </div>
  <div>
    <img :src="croppedImage" />
  </div>
</template>

<script lang="ts">
import Cropper from 'cropper.js'

import 'cropperjs/dist/cropper.css';
// const { BASE_URL } = import.meta.env;

export default {
  name: 'CropperExample',
  data() {
    return {
      cropperCanvas: null,
      cropperImage: null,
      cropperSelection: null,
      cropperSelections: null,
      imageSrc: '',
      croppedImage: '',
      defaultTemplate: `
        <cropper-canvas background>
          <cropper-image></cropper-image>
          <cropper-shade hidden></cropper-shade>
          <cropper-handle action="select" plain></cropper-handle>
          <cropper-selection initial-coverage="0.5" movable resizable>
            <cropper-grid role="grid" bordered covered></cropper-grid>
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
      `,
    }
  },
  mounted() {
    const image = new Image()

    image.src = this.imageSrc
    image.alt = 'Picture'

    this.cropper = new Cropper(image, {
      container: '.cropper-container',
      // template: this.defaultTemplate,
    })

    // this.cropper = new Cropper(this.$refs.imageRef as HTMLImageElement, {
    //   viewMode: 1,
    //   autoCrop: true,
    //   autoCropArea: 1,
    //   movable: true,
    //   zoomable: true,
    //   scalable: false,
    //   cropBoxResizable: true,
    //   minCropBoxWidth: 50,
    //   minCropBoxHeight: 50,
    // })


    if (this.cropper) {
      this.cropperCanvas = this.cropper.getCropperCanvas()
      console.log('this.cropperCanvas : ', this.cropperCanvas)

      this.cropperImage = this.cropper.getCropperImage()
      console.log('this.cropperImage : ', this.cropperImage)

      this.cropperSelection = this.cropper.getCropperSelection()
      console.log('this.cropperSelection : ', this.cropperSelection)

      this.cropperSelections = this.cropper.getCropperSelections()
      console.log('this.cropperSelections : ', this.cropperSelections)
    }
  },
  methods: {
    // 讀取圖檔(點擊input)
    takeImage() {
      const input = document.querySelector('#srcInput') as HTMLInputElement
      if (input) input.click()
    },
    // 讀取圖檔(選取檔案，更換cropper的圖檔)
    uploadFile(event: Event) {
      const target = event.target as HTMLInputElement
      if (target.files && target.files[0]) {
        const url = URL.createObjectURL(target.files[0])
        this.cropperImage.src = url
        target.value = ''
      }
    },
    // 輸出畫布
    async exportCanvas() {
      const canvasEl = await (this.cropperCanvas as any).$toCanvas({
        width: 300, // optional: 指定輸出尺寸
        height: 300,
        beforeDraw(ctx, canvas) {
          // optional: 畫背景或加 filter
          ctx.fillStyle = 'white'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
        },
      })

      // 把 canvas 加到 DOM（例如預覽區）
      const preview = this.$refs.previewContainer as HTMLElement
      preview.innerHTML = ''
      preview.appendChild(canvasEl)
    },
    // 輸出裁切框image
    async exportSelection() {
      const selectionEl = await (this.cropperSelection as any).$toCanvas({
        width: 300, // optional: 指定輸出尺寸
        height: 300,
        beforeDraw(ctx, canvas) {
          // optional: 畫背景或加 filter
          ctx.fillStyle = 'white'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
        },
      })

      // 把 canvas 加到 DOM（例如預覽區）
      const preview = this.$refs.previewContainer as HTMLElement
      preview.innerHTML = ''
      preview.appendChild(selectionEl)
    },

    // 旋轉image(累加)
    imageRotate(angle = 0) {
      const angleStr = `${angle}deg`
      this.cropperImage.$rotate(angleStr)
    },

    // 旋轉image(累加)
    imageSkew(x = 0, y = 0) {
      const skewStr = `${x}deg, ${y}deg`
      console.log(skewStr)
      this.cropperImage.$skew(skewStr)
    },

    // 梯形
    async trapezoid(deltaLength: number, foward: string) {
      const canvas = await this.cropperCanvas.$toCanvas() // 輸出DOM canvas
      const warpedImage = (await this.warpTrapezoid(canvas, 800, 400)) as HTMLCanvasElement
      this.cropperImage.src = warpedImage // TODO 輸出要置中
    },
    
    async warpTrapezoid(srcCanvas: HTMLCanvasElement, topWidth: number, bottomWidth: number) {
      const srcWidth = srcCanvas.width
      const srcHeight = srcCanvas.height

      // Output canvas
      const outCanvas = document.createElement('canvas')
      outCanvas.width = topWidth
      outCanvas.height = srcHeight
      const outCtx = outCanvas.getContext('2d')!

      const widthDiff = Math.abs(bottomWidth - topWidth)
      const step = widthDiff / srcHeight

      // 變形方向為垂直
      if (1) {
        const foward = bottomWidth > topWidth ? 1 : -1

        if (foward!==-1) {
          outCanvas.width = bottomWidth
        } else {
          outCanvas.width = topWidth
        }

        for (let y = 0; y < srcHeight; y++) {
          const lineWidth = topWidth + step * y * foward
          const scale = lineWidth / srcWidth

          const dx = (bottomWidth - lineWidth) / 2

          outCtx.save()
          outCtx.translate(dx, y)
          outCtx.scale(scale, 1)

          outCtx.drawImage(
            srcCanvas, // 來源畫布
            0, y, // 來源 X, Y（從第 y 列開始）
            srcWidth, 1,  // 來源寬度 = srcWidth，高度 = 1 像素
            0, 0, // 輸出 X, Y （貼到 outCanvas 左上角）
            srcWidth, 1 // 輸出寬度、高度
          )
          outCtx.restore()
        }
      }
      // 變形方向為水平
      else {
      }
      return outCanvas.toDataURL()
    },


    // TODO
    // selection (cropBox) 預設為圖檔大 且拖拉不能超過圖檔
  },
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
}

.manu-button {
  display: inline-block;
  width: 100%;
}

.cropper-container {
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.375rem;
  margin-bottom: 1rem;
  margin-top: 1rem;
  padding: 1.25rem 1.5rem;

  :deep(cropper-canvas) {
    height: 360px;
  }
}
</style>