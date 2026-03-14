<template>
  <div class="hero-visual" aria-hidden="true">
    <div class="hero-cloud">
      <div class="hero-video-wrap">
        <video
          ref="videoRef"
          class="hero-video"
          src="/videos/heroReady.mp4"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
          @loadedmetadata="onVideoLoadedMetadata"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: "HeroVisual" });

/** Желаемая длительность одного цикла в секундах (10, 15, 20 и т.д.). Видео ускорится/замедлится под эту длительность. */
const props = withDefaults(
  defineProps<{
    targetDurationSeconds?: number;
  }>(),
  { targetDurationSeconds: 10 }
);

const videoRef = ref<HTMLVideoElement | null>(null);

function setPlaybackRate(video: HTMLVideoElement) {
  if (!props.targetDurationSeconds || props.targetDurationSeconds <= 0) return;
  const duration = video.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;
  video.playbackRate = duration / props.targetDurationSeconds;
}

function onVideoLoadedMetadata(e: Event) {
  const video = e.currentTarget as HTMLVideoElement;
  if (video) setPlaybackRate(video);
}

onMounted(() => {
  const video = videoRef.value;
  if (!video) return;
  if (Number.isFinite(video.duration) && video.duration > 0) {
    setPlaybackRate(video);
  } else {
    video.addEventListener("loadedmetadata", () => setPlaybackRate(video), {
      once: true,
    });
  }
});
</script>
<style lang="scss" scoped>
@use "~/assets/scss/variables" as *;

.hero-visual {
  width: 100%;
  max-width: 480px;
  flex-shrink: 0;
}

.hero-cloud {
  width: 100%;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 52% 48% 55% 45% / 48% 52% 45% 55%;
}

.hero-video-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 400 / 270;
  max-height: 380px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(245, 245, 247);
  border-radius: 52% 48% 55% 45% / 48% 52% 45% 55%;
  animation: cloud-float 10s ease-in-out infinite;
}

@keyframes cloud-float {
  0%,
  100% {
    border-radius: 60% 40% 35% 65% / 55% 45% 55% 45%;
  }
  25% {
    border-radius: 40% 60% 65% 35% / 45% 55% 40% 60%;
  }
  50% {
    border-radius: 55% 45% 40% 60% / 60% 40% 60% 40%;
  }
  75% {
    border-radius: 35% 65% 60% 40% / 50% 50% 45% 55%;
  }
}

/* Обрезка: 5px сверху/снизу, 100px слева/справа */
.hero-video {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center center;
}

@media (min-width: $bp-tablet) {
  .hero-visual {
    max-width: 520px;
  }

  .hero-cloud {
    border-radius: 28px;
  }

  .hero-video-wrap {
    max-height: 420px;
  }
}
</style>
