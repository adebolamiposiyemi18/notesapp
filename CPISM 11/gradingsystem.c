#include<stdio.h>
int score;

int main() {

printf("*********************************\n");
printf("  WELCOME TO MY GRADING SYSTEM\n");
printf("**********************************\n");

printf("Enter the student's percentage score/100\n");

scanf("%d",&score);
if(score >100 || score < 0) {

printf("Enter a valid score!") ;
}


 else if(score >=70){
printf("Your grade is A\n");
  printf("EXCELLENT\n") ;

}
else if(score >=60){
printf("Your grade is B\n") ;
printf("GOOD\n");
}
else if(score >=50){
printf("Your grade is C\n");
printf("FAIR\n");
}

else if(score >=40){
 printf("Your grade is D\n");
 printf("")

}

return 0;
}
