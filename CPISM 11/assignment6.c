
#include<stdio.h>

int main () {
  int rows = 5;
  int columns = 5;

for(int i = 1; i<= rows; i++){

 for(int j = 1;j<= columns; j++){
    printf("%d*%d = %d\n", i, j , i* j);
 }
  printf("\n");


}






return 0;
}
