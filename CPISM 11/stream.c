#include<stdio.h>

char name[20];
int age;
float score;
int main () {



    FILE *file;
 char name[20];
int age;
float score;
printf("=====STUDENT DETAILS======\n");
printf("Enter the student's name: ");
scanf("%s", name);
printf("Enter the student's age: ");
scanf("%d",age);
printf("Enter the student's score: ");
scanf("%1f",score);

file = fopen("student.c","w");




return 0;
}
