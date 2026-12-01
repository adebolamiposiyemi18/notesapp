#include<stdio.h>

int main() {


int scores[20];

for(int i = 0; i < 5; i++){

printf("Enter the score of student %d: ", i + 1);

scanf("%d", &scores[i]);
 break;

printf("The score of the student are:%d\n",scores[i]);

}




    return 0;
}

