import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Button,
} from "react-native";

import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  getCountFromServer,
  QueryDocumentSnapshot,
  DocumentData,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";
import ListingCard from "../components/ListingCard";
import Filters from "../components/Filters";

const PAGE_SIZE = 6;

const ListingScreen = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastDoc, setLastDoc] =
    useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const [category, setCategory] = useState<string | null>(null);
  const [area, setArea] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  // 🔹 Build Query
  const buildQuery = () => {
    let q = query(
      collection(db, "listings"),
      orderBy("createdAt", "desc"),
      limit(PAGE_SIZE)
    );

    if (category) {
      q = query(q, where("category", "==", category));
    }

    if (area) {
      q = query(q, where("area", "==", area));
    }

    return q;
  };

  // 🔹 Fetch Listings
  const fetchListings = async (loadMore = false) => {
    if (loading) return;

    setLoading(true);

    try {
      let q: any = buildQuery();

      if (loadMore && lastDoc) {
        q = query(q, startAfter(lastDoc));
      }

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setListings((prev) =>
        loadMore ? [...prev, ...data] : data
      );

      const lastVisible = snapshot.docs[snapshot.docs.length - 1];
      setLastDoc(lastVisible);

      setHasMore(snapshot.docs.length === PAGE_SIZE);
    } catch (e) {
      console.log("Error:", e);
    }

    setLoading(false);
  };

  // 🔹 Fetch Count
  const fetchCount = async () => {
    let q = query(collection(db, "listings"));

    if (category) {
      q = query(q, where("category", "==", category));
    }

    if (area) {
      q = query(q, where("area", "==", area));
    }

    const snapshot = await getCountFromServer(q);
    setTotalCount(snapshot.data().count);
  };

  // 🔄 Reset when filters change
  useEffect(() => {
    setListings([]);
    setLastDoc(null);
    setHasMore(true);

    fetchListings(false);
    fetchCount();
  }, [category, area]);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Filters
        category={category}
        setCategory={setCategory}
        area={area}
        setArea={setArea}
      />

      <Text style={{ marginVertical: 10 }}>
        {totalCount} results
      </Text>

      {loading && listings.length === 0 ? (
        <ActivityIndicator />
      ) : listings.length === 0 ? (
        <Text>No results found</Text>
      ) : (
        <FlatList
          data={listings}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ListingCard item={item} />
          )}
        />
      )}

      {hasMore && !loading && (
        <Button
          title="Load More"
          onPress={() => fetchListings(true)}
        />
      )}
    </View>
  );
};

export default ListingScreen;