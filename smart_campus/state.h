/* Campus data lives in simplified.c; this keeps changes between web requests. */
#include <stdio.h>
extern char building[5][30];
extern float load[5];
extern int status[5];
static void load_state(void) {
    FILE *f = fopen("campus_state.txt", "r");
    if (!f) return;
    for (int i = 0; i < 5; i++)
        if (fscanf(f, "%f %d", &load[i], &status[i]) != 2) break;
    fclose(f);
}
static inline void save_state(void) {
    FILE *f = fopen("campus_state.txt", "w");
    if (!f) return;
    for (int i = 0; i < 5; i++) fprintf(f, "%f %d\n", load[i], status[i]);
    fclose(f);
}
