import "../hicConfig";
import { api } from "@hboictcloud/api";

export class CommentCountController {
    public async updateCommentCount(postingId: number): Promise<void> {
        try {
            const post = await api.queryDatabase("SELECT post_id FROM post",);
            const postingId = post[0]?.post_id;

            const result: Array<{ comment_id: number }> = await api.queryDatabase(
                "SELECT comment_id FROM comment WHERE post_id = ?",
                [postingId]
            ) as Array<{ comment_id: number }>;

            // Controleer dat result een geldige array is en tel het aantal resultaten
            const commentCount: number = Array.isArray(result) ? result.length : 0;

            // Debugging voor extra inzicht
            console.log(`Post ID: ${postingId}`);
            console.log(`Aantal comments gevonden: ${commentCount}`);

            // Update de post-tabel met een gegarandeerd geldig getal
            await api.queryDatabase(
                "UPDATE post SET commentCount = ? WHERE post_id = ?",
                [commentCount, postingId]
            );

            console.log(`CommentCount bijgewerkt naar ${commentCount} voor post_id ${postingId}`);
        }

        catch (error) {
            console.error("Fout bij het updaten van de commentCount:", error);
        }
    }
}
