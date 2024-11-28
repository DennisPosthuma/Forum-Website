import "../hicConfig";
import { api } from "@hboictcloud/api";

export class CommentCountController {
    public async updateCommentCount(): Promise<void> {
        try {
            // Haal alle post_id's uit de database
            const posts = await api.queryDatabase("SELECT post_id FROM post");

            // Loop door alle posts
            for (let i = 0; i < posts.length; i++) {
                const currentPostId = posts[i]?.post_id; // Gebruik een andere naam voor de post_id variabele

                // Haal de comments op voor de huidige post_id
                const result: Array<{ comment_id: number }> = await api.queryDatabase(
                    "SELECT comment_id FROM comment WHERE post_id = ?",
                    [currentPostId]
                ) as Array<{ comment_id: number }>;

                // Controleer of result een geldige array is en tel het aantal resultaten
                const commentCount: number = Array.isArray(result) ? result.length : 0;

                // Debugging voor extra inzicht
                console.log(`Post ID: ${currentPostId}`);
                console.log(`Aantal comments gevonden: ${commentCount}`);

                // Update de post-tabel met het commentCount
                await api.queryDatabase(
                    "UPDATE post SET commentCount = ? WHERE post_id = ?",
                    [commentCount, currentPostId]
                );

                console.log(`CommentCount bijgewerkt naar ${commentCount} voor post_id ${currentPostId}`);
            }
        }

        catch (error) {
            console.error("Fout bij het updaten van de commentCount:", error);
        }
    }
}
