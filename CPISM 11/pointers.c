#include<stdio.h>

int main () {

//int age = 16;
//char alpha = 'A';
//
//printf("%p\n",&age);
//printf("%p",&alpha);
//int* ptr = &age;
//printf("%p\n",ptr);
//
//int userInput;
//printf("enter a number\n");
//scanf("%p",&userInput);
//printf("%d",userInput);

int array[5] = {20,13,80,43,53};

for(int i = 0; i < 5 ;i++){
  printf("%p\n",array[1]);
}


int myNum = 21;
char alph = 'a';
int *ptr = &myNum;
int **pptr = &ptr;

printf("%zu\n",sizeof(myNum));
printf("%zu", sizeof(al));









return 0;
}
