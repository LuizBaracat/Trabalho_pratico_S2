// Função swap
const swap = (vetor, pos1, pos2) => {
  let temp = vetor[pos1];
  vetor[pos1] = vetor[pos2];
  vetor[pos2] = temp;
};

// Função shuffle
const shuffle = (vetor, numTrocas) => {
  for (let i = 0; i < numTrocas; i++) {
    let pos1 = Math.floor(Math.random() * vetor.length);
    let pos2 = Math.floor(Math.random() * vetor.length);
    swap(vetor, pos1, pos2);
  }
};

// Função bubble_sort
const bubble_sort = (vetor) => {
  let n = vetor.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (vetor[j] > vetor[j + 1]) {
        swap(vetor, j, j + 1);
      }
    }
  }
};

// Função selection_sort
const selection_sort = (vetor) => {
  let n = vetor.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (vetor[j] < vetor[minIndex]) {
        minIndex = j;
      }
    }
    swap(vetor, i, minIndex);
  }
};

// Função particionamento
const particionamento = (vetor, inicio, fim, pivot) => {
  let i = inicio;
  let j = fim;
  while (i <= j) {
    while (vetor[i] < pivot) i++;
    while (vetor[j] > pivot) j--;
    if (i <= j) {
      swap(vetor, i, j);
      i++;
      j--;
    }
  }
  return i;
};

// Função quick_sort
const quick_sort = (vetor, inicio, fim) => {
  if (inicio < fim) {
    let pivot = vetor[Math.floor((inicio + fim) / 2)];
    let index = particionamento(vetor, inicio, fim, pivot);
    quick_sort(vetor, inicio, index - 1);
    quick_sort(vetor, index, fim);
  }
};

