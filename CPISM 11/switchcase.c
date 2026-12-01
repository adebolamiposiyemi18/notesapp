
#include<stdio.h>

int day;

int main() {
 printf("Enter 1-7\n");
 scanf("%d",&day);
/*
 if(day <=5)
 {
     printf("Happy weekday");
 }
 else(day >=6);
 {
     printf("Happy weekend");
 }
*/
switch(day){

case 1:
case 2:
case 3:
case 4:
case 5:
  printf("Happy weekday!");
   break;
case 6:
case 7:
  printf("Happy weekend!");
    break;
default:
   printf("Enter a valid number");
    break;



}

return 0;
 }





