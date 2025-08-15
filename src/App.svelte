<script lang="ts">
  import { Lock, LockOpen } from '@lucide/svelte';
  import { onMount } from 'svelte';
  import { slide } from 'svelte/transition';

  let digits = ['', '', '', '', '', ''];
  let otpContainer

  onMount(() => {
    (otpContainer.children[0]).focus();
  });

  function handleInput(e, index) {
    const inputElement = e.target
    const value = inputElement.value.replace(/[^0-9]/g, '');
    if (value.length > 1) {
      digits[index] = value.charAt(0);
    } else {
      digits[index] = value;
    }
    inputElement.value = digits[index];

    if (digits[index] && index < 5) {
      (otpContainer.children[index + 1]).focus();
    }
  }


  function handleKeydown(e, index) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      e.preventDefault();
      (otpContainer.children[index - 1]).focus();
    }
    if (e.key === 'Delete') {
      digits[index] = '';
      e.preventDefault();
    }
  }


  function handlePaste(e) {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim().slice(0, 6);
    const pastedDigits = pastedData.split('');
    
    digits = [...pastedDigits, ...digits.slice(pastedDigits.length)].map(d => d || '');

    const nextIndex = Math.min(pastedDigits.length, 5);
    (otpContainer.children[nextIndex]).focus();
  }
  $: remainingDigits = digits.filter(d => d === '').length;
  $: isCorrectCode = remainingDigits > 0 || digits.join('') === '123456';
</script>

<main class="bg-blue-50 flex justify-center items-center h-screen">
  <div class="rounded-xl bg-white flex flex-col justify-center items-center w-[400px] h-[400px] p-8 auth ">
    
    <div class="p-6 rounded-full transition-colors duration-300"
      class:bg-blue-50={remainingDigits > 0} 
      class:bg-red-50={!isCorrectCode && remainingDigits === 0}
      class:bg-green-50={isCorrectCode && remainingDigits === 0} 
      class:text-blue-500={remainingDigits > 0} 
      class:text-red-500={!isCorrectCode && remainingDigits === 0}
      class:text-green-500={isCorrectCode && remainingDigits === 0}
      >
      {#if isCorrectCode && remainingDigits === 0}
        <LockOpen size={40}/>
      {:else}
        <Lock size={40} />
      {/if}
    </div>

    <div class="text-xl font-semibold mt-3">Easy Peasy</div>
    <p class="text-center text-xs font-[400] mt-3">Enter 123456 code for correct password.</p>

    <div class="otp-container flex justify-center gap-x-3 w-full mt-10" bind:this={otpContainer}>
      {#each digits as digit, index}
        <input
          type="tel"
          inputmode="numeric"
          pattern="[0-9]"
          maxlength="1"
          class="otp-input w-12 h-12 text-center border rounded-lg text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          class:text-red-600={!isCorrectCode && remainingDigits === 0}
          class:text-blue-600={isCorrectCode}
          bind:value={digits[index]}
          on:input={(e) => handleInput(e, index)}
          on:keydown={(e) => handleKeydown(e, index)}
          on:paste={handlePaste}
        />
      {/each}
    </div>

    {#if remainingDigits > 0}
      <div class="bg-gray-200 text-gray-500 font-semibold text-center py-3 mt-5 rounded-lg w-full mx-auto">
        {remainingDigits} digits left
      </div>
    {:else}
      <button transition:slide class="w-full mx-auto relative z-10 overflow-hidden text-white font-semibold text-center py-3 mt-5 rounded-lg group"
        class:bg-blue-500={isCorrectCode}
        class:bg-red-500={!isCorrectCode}>
        <span class="relative z-20">
          {#if isCorrectCode}
            Let's go
          {:else}
            Wrong code!
          {/if}
        </span>
        <span class="absolute inset-0 transition-transform duration-500 ease-in-out transform scale-x-0 origin-right group-hover:scale-x-100 z-10"
          class:bg-blue-600={isCorrectCode}
          class:bg-red-600={!isCorrectCode}></span>
      </button>
    {/if}
  </div>
</main>


<style>
  button.group {
    transition: background-color 0.5s ease-in-out;
  }

  button.group:hover .bg-blue-600,
  button.group:hover .bg-red-600 {
    transform: scaleX(1);
  }

  .auth{
    box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
  }
</style>
