#include<stdio.h>
#include<stdbool.h>

void Age(int age){
if(age>=18){
 printf("eligible");

}
else{
printf("ineligible") ;


}
}
int main() {
    int age;
printf("enter your age\n");
scanf("%d",&age);
Age(age);
return 0;
}
