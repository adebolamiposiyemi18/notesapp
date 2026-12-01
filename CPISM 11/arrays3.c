#include<stdio.h>



int main() {


int scores[20];

for(int i = 0; i < 5; i++){

printf("Enter the score of student %d: ", i + 1);

scanf("%d", &scores[i]);

}
 printf("The scores are:\n");

for(int i = 1; i< 6; i++){

    printf("%d\n",scores[i]);

}





return 0;
}



















