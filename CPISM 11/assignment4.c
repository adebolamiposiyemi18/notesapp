#include<stdio.h>


char fullName[50];
int age;
int jambScore;
int waecCredits;

void welcomeMessage(){
printf("Welcome to the admissions' site!\n");
}
void collectStudentDetails(){
 printf("Enter your full name\n");
 scanf("%s",&fullName);

 printf("Enter your age\n");
 scanf("%d",&age);

printf("Enter your jamb score\n");
scanf("%d",&jambScore);

 printf("Enter the number of your WAEC credits\n");
 scanf("%d",&waecCredits);

}
int checkEligibility(){
if(age >=16 && jambScore >=200 && waecCredits >=5){
  return 1;

}
return 0;
}
void displayResult(int eligible){

if(eligible ==1)
{
printf("Congrats\n");
printf("You are eligible for admission.\n") ;

}
 else
{
  if(age <16)
{
    printf("You don't meet the age requirement.\n");
}
 if(jambScore <200)
{
   printf("Your JAMB score is below the required score.\n");

}
if(waecCredits <5)
{
    printf("You do not have enough WAEC creditS\n");
}
}


}


int main() {

int eligible;


welcomeMessage();
collectStudentDetails();

eligible = checkEligibility();

displayResult(eligible);



return 0;
}












